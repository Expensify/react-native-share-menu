package com.meedan;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import java.util.HashMap;
import java.util.Map;

import com.facebook.react.BaseReactPackage;
import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.module.model.ReactModuleInfo;
import com.facebook.react.module.model.ReactModuleInfoProvider;

// The React Native CLI autolinks a library by scanning its sources for a class declared as
// implementing ReactPackage, so the redundant `implements ReactPackage` stays.
public class ShareMenuPackage extends BaseReactPackage implements ReactPackage {
  @Nullable
  @Override
  public NativeModule getModule(@NonNull String name, @NonNull ReactApplicationContext reactContext) {
    if (ShareMenuModule.NAME.equals(name)) {
      return new ShareMenuModule(reactContext);
    }
    return null;
  }

  @NonNull
  @Override
  public ReactModuleInfoProvider getReactModuleInfoProvider() {
    return () -> {
      Map<String, ReactModuleInfo> moduleInfos = new HashMap<>();
      moduleInfos.put(
          ShareMenuModule.NAME,
          new ReactModuleInfo(
              ShareMenuModule.NAME,
              ShareMenuModule.class.getName(),
              false, // canOverrideExistingModule
              true, // needsEagerInit: the constructor registers the activity listener that catches shares
              false, // isCxxModule
              true // isTurboModule
          ));
      return moduleInfos;
    };
  }
}
