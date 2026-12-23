package com.ochagwu.voicedebtbook;
import android.app.Activity;import android.os.Bundle;import android.webkit.*;
public class MainActivity extends Activity{WebView w;
protected void onCreate(Bundle b){super.onCreate(b);w=new WebView(this);w.getSettings().setJavaScriptEnabled(true);w.getSettings().setDomStorageEnabled(true);w.setWebViewClient(new WebViewClient());setContentView(w);w.loadUrl("file:///android_asset/index.html");}
public void onBackPressed(){if(w.canGoBack())w.goBack();else super.onBackPressed();}}