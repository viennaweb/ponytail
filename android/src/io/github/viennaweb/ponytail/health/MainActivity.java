package io.github.viennaweb.ponytail.health;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.health.connect.HealthConnectException;
import android.health.connect.HealthConnectManager;
import android.health.connect.InsertRecordsResponse;
import android.health.connect.ReadRecordsRequestUsingFilters;
import android.health.connect.ReadRecordsResponse;
import android.health.connect.datatypes.DataOrigin;
import android.health.connect.datatypes.Device;
import android.health.connect.datatypes.ExerciseSessionRecord;
import android.health.connect.datatypes.ExerciseSessionType;
import android.health.connect.datatypes.Metadata;
import android.health.connect.datatypes.Record;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.OutcomeReceiver;
import android.util.Log;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

/**
 * Nimmt Einheiten von der Ponytail-Web-App entgegen und schreibt sie in Health Connect.
 * Samsung Health liest sie von dort. Link: ponytail://health?s=id,ende,minuten,modus;id,ende,…
 * (ende = Millisekunden seit 1970, modus = home | gym | relax | cardio | yoga)
 */
public class MainActivity extends Activity {
  static final String PERM = "android.permission.health.WRITE_EXERCISE", TAG = "PonytailHealth";
  boolean ui;

  @Override protected void onCreate(Bundle b) { super.onCreate(b); if (b == null) handle(); else show(null); }

  // Beim Zurückkommen neu zeichnen: Erlaubnis und Zahl der Einträge können sich geändert haben
  @Override protected void onRestart() { super.onRestart(); if (ui) show(null); }

  boolean granted() { return checkSelfPermission(PERM) == PackageManager.PERMISSION_GRANTED; }

  void handle() {
    Uri u = getIntent().getData();
    if (u == null) show(null);
    else if (granted()) send(u);
    else requestPermissions(new String[] {PERM}, 1);
  }

  @Override public void onRequestPermissionsResult(int code, String[] p, int[] r) {
    Uri u = getIntent().getData();
    if (granted() && u != null) send(u);
    else show(granted() ? null : "Der Zugriff wurde nicht erlaubt. Ohne ihn kann nichts übertragen werden.");
  }

  /** Der Link kann von jeder Webseite kommen, deshalb wird alles Unplausible verworfen. */
  static List<Record> parse(String s) {
    List<Record> out = new ArrayList<>();
    long now = System.currentTimeMillis();
    for (String part : (s == null ? "" : s).split(";")) {
      String[] f = part.split(",");
      try {
        long end = Long.parseLong(f[1]), min = Long.parseLong(f[2]);
        if (!f[0].matches("[a-z0-9]{1,20}") || min < 1 || min > 360 || end > now + 60_000 || end < 1_600_000_000_000L) continue;
        boolean gym = f[3].equals("gym"), relax = f[3].equals("relax"), cardio = f[3].equals("cardio"), yoga = f[3].equals("yoga");
        int type = gym ? ExerciseSessionType.EXERCISE_SESSION_TYPE_STRENGTH_TRAINING
            : relax ? ExerciseSessionType.EXERCISE_SESSION_TYPE_STRETCHING
            : yoga ? ExerciseSessionType.EXERCISE_SESSION_TYPE_YOGA
            // „Cardio“ gibt es nicht als Art. Eigene Namen sieht Samsung Health bei „Sonstiges“ vor (OTHER + CUSTOM_TITLE), der Titel steht unten
            : cardio ? ExerciseSessionType.EXERCISE_SESSION_TYPE_OTHER_WORKOUT
            : ExerciseSessionType.EXERCISE_SESSION_TYPE_CALISTHENICS;
        // Gleiche clientRecordId = gleicher Eintrag, keine Dubletten. Ohne höhere Version würde Health Connect
        // erneutes Senden still verwerfen, und Samsung Health bekäme beim zweiten Versuch keine Änderung zu sehen.
        Metadata m = new Metadata.Builder().setClientRecordId("ponytail-" + f[0]).setClientRecordVersion(now)
            .setRecordingMethod(Metadata.RECORDING_METHOD_ACTIVELY_RECORDED)
            .setDevice(new Device.Builder().setType(Device.DEVICE_TYPE_PHONE)
                .setManufacturer(Build.MANUFACTURER).setModel(Build.MODEL).build()).build();
        out.add(new ExerciseSessionRecord.Builder(m, Instant.ofEpochMilli(end - min * 60_000), Instant.ofEpochMilli(end), type)
            .setTitle(gym ? "Ponytail Gym" : relax ? "Ponytail Entspannen" : cardio ? "Ponytail Cardio" : yoga ? "Ponytail Yoga" : "Ponytail Haltung").build());
      } catch (RuntimeException e) { Log.w(TAG, "übersprungen: " + part); }
    }
    return out;
  }

  void send(Uri u) {
    List<Record> all = parse(u.getQueryParameter("s"));
    if (all.isEmpty()) { show("Es gab keine Einheit zum Übertragen."); return; }
    insert(all, 0);
  }

  /** Health Connect nimmt höchstens 1000 Einträge auf einmal. */
  void insert(List<Record> all, int from) {
    int to = Math.min(from + 1000, all.size());
    getSystemService(HealthConnectManager.class).insertRecords(all.subList(from, to), getMainExecutor(),
        new OutcomeReceiver<InsertRecordsResponse, HealthConnectException>() {
          @Override public void onResult(InsertRecordsResponse r) {
            if (to < all.size()) { insert(all, to); return; }
            Log.i(TAG, "geschrieben: " + all.size());
            Toast.makeText(MainActivity.this, all.size() == 1 ? "Einheit an Health Connect übertragen"
                : all.size() + " Einheiten an Health Connect übertragen", Toast.LENGTH_LONG).show();
            finishAndRemoveTask(); // zurück zu Ponytail, auch wenn diese App schon offen war
          }
          @Override public void onError(HealthConnectException e) {
            Log.e(TAG, "Fehler", e);
            show("Übertragen hat nicht geklappt: " + e.getMessage());
          }
        });
  }

  /** Bevorzugt die installierte Web-App, denn nur dort (nicht in einem anderen Browser) liegt der Verlauf. */
  void openPonytail() {
    Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("https://viennaweb.github.io/ponytail/#profil"))
        .addCategory(Intent.CATEGORY_BROWSABLE).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
    for (ResolveInfo r : getPackageManager().queryIntentActivities(i, PackageManager.MATCH_ALL))
      if (r.activityInfo.packageName.contains("webapk")) i.setPackage(r.activityInfo.packageName);
    try { startActivity(i); }
    catch (ActivityNotFoundException e) { show("Es wurde kein Browser gefunden, der Ponytail öffnen kann."); }
  }

  void show(String problem) {
    ui = true;
    LinearLayout l = new LinearLayout(this);
    l.setOrientation(LinearLayout.VERTICAL);
    int p = (int) (24 * getResources().getDisplayMetrics().density);
    l.setPadding(p, p, p, p);
    text(l, "Ponytail Health", 28);
    if (problem != null) text(l, problem, 18);
    if (granted()) {
      text(l, "Fertig eingerichtet. Diese App musst du nicht mehr öffnen: Trainiert und übertragen wird in Ponytail.", 18);
      showCount(text(l, "", 18));
      button(l, "Ponytail öffnen", this::openPonytail);
      text(l, "In Ponytail findest du unter Profil die Karte „Samsung Health“. Dort schaltest du die Übertragung ein.", 16);
    } else {
      text(l, "Damit deine Einheiten in Samsung Health landen, braucht diese App die Erlaubnis, Trainings in Health Connect einzutragen.", 18);
      button(l, "Zugriff erlauben", () -> requestPermissions(new String[] {PERM}, 1));
    }
    button(l, "Health Connect öffnen", () -> startActivity(new Intent("android.health.connect.action.HEALTH_HOME_SETTINGS")));
    text(l, "Damit Samsung Health die Einträge übernimmt: in Health Connect unter App-Berechtigungen „Samsung Health“ das Lesen von Trainings erlauben und Samsung Health danach einmal öffnen.", 16);
    text(l, "Datenschutz: Übertragen werden nur Beginn, Dauer und Art der Einheit. Die Daten bleiben auf deinem Handy in Health Connect. Diese App liest nur ihre eigenen Einträge und hat keinen Internetzugriff.", 14);
    ScrollView s = new ScrollView(this);
    s.setFitsSystemWindows(true);
    s.setBackgroundColor(0xFFFFF6F1);
    s.addView(l);
    setContentView(s);
  }

  /** Eigene Einträge darf eine App ohne Leserecht sehen. Zeigt, ob die Einheiten bis Health Connect gekommen sind. */
  void showCount(TextView v) {
    getSystemService(HealthConnectManager.class).readRecords(
        new ReadRecordsRequestUsingFilters.Builder<>(ExerciseSessionRecord.class)
            .addDataOrigins(new DataOrigin.Builder().setPackageName(getPackageName()).build()).setPageSize(1000).build(),
        getMainExecutor(), new OutcomeReceiver<ReadRecordsResponse<ExerciseSessionRecord>, HealthConnectException>() {
          @Override public void onResult(ReadRecordsResponse<ExerciseSessionRecord> r) {
            int n = r.getRecords().size();
            v.setText(n == 0 ? "In Health Connect ist noch keine Einheit eingetragen."
                : "In Health Connect eingetragen: " + (n == 1 ? "1 Einheit" : n + " Einheiten"));
          }
          @Override public void onError(HealthConnectException e) {
            Log.e(TAG, "Zählen", e);
            v.setText("Die Einträge in Health Connect ließen sich nicht zählen.");
          }
        });
  }

  TextView text(LinearLayout l, String t, int sp) {
    TextView v = new TextView(this);
    v.setText(t); v.setTextSize(sp); v.setTextColor(0xFF1D1526); v.setPadding(0, 0, 0, sp * 2);
    l.addView(v);
    return v;
  }

  void button(LinearLayout l, String t, Runnable r) {
    Button v = new Button(this);
    v.setText(t); v.setAllCaps(false); v.setOnClickListener(x -> r.run());
    LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
    lp.bottomMargin = (int) (16 * getResources().getDisplayMetrics().density);
    l.addView(v, lp);
  }
}
