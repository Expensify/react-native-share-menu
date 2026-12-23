import {
  NativeModules,
  NativeEventEmitter,
  TurboModuleRegistry,
} from "react-native";

const ShareMenu =
  TurboModuleRegistry.get("ShareMenu") ?? NativeModules.ShareMenu;
const ShareMenuReactViewModule =
  TurboModuleRegistry.get("ShareMenuReactView") ??
  NativeModules.ShareMenuReactView;

const EventEmitter = new NativeEventEmitter(ShareMenu);

const NEW_SHARE_EVENT_NAME = "NewShareEvent";

export const ShareMenuReactView = {
  dismissExtension(error = null) {
    ShareMenuReactViewModule.dismissExtension(error);
  },
  openApp() {
    ShareMenuReactViewModule.openApp();
  },
  continueInApp(extraData = null) {
    ShareMenuReactViewModule.continueInApp(extraData);
  },
  data() {
    return ShareMenuReactViewModule.data();
  },
};

export default {
  /**
   * @deprecated Use `getInitialShare` instead. This is here for backwards compatibility.
   */
  getSharedText(callback) {
    this.getInitialShare(callback);
  },
  getInitialShare(callback) {
    ShareMenu.getSharedText(callback);
  },
  addNewShareListener(callback) {
    const subscription = EventEmitter.addListener(
      NEW_SHARE_EVENT_NAME,
      callback
    );

    return subscription;
  },
};
