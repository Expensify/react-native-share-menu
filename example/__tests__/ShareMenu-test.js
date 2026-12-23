function makeFakeModules() {
  return {
    ShareMenu: {
      getSharedText: jest.fn(),
      addListener: jest.fn(),
      removeListeners: jest.fn(),
    },
    ShareMenuReactView: {
      openApp: jest.fn(),
      dismissExtension: jest.fn(),
      continueInApp: jest.fn(),
      data: jest.fn(),
    },
  };
}

// `index.js` resolves its native modules once, at import time, so every case needs
// its own module registry with `react-native` stubbed before the library loads.
function loadLibrary(installFakes) {
  jest.resetModules();
  const ReactNative = require('react-native');
  const fakes = makeFakeModules();
  installFakes(ReactNative, fakes);
  return {fakes, library: require('react-native-share-menu')};
}

function expectBothModulesReached(installFakes) {
  const {fakes, library} = loadLibrary(installFakes);

  const callback = jest.fn();
  library.default.getInitialShare(callback);
  expect(fakes.ShareMenu.getSharedText).toHaveBeenCalledWith(callback);

  library.ShareMenuReactView.openApp();
  expect(fakes.ShareMenuReactView.openApp).toHaveBeenCalled();
}

afterEach(() => {
  jest.restoreAllMocks();
});

it('resolves both native modules through TurboModuleRegistry', () => {
  expectBothModulesReached((ReactNative, fakes) => {
    jest
      .spyOn(ReactNative.TurboModuleRegistry, 'get')
      .mockImplementation(name => fakes[name]);
  });
});

it('falls back to NativeModules when there is no Turbo Module', () => {
  expectBothModulesReached((ReactNative, fakes) => {
    jest.spyOn(ReactNative.TurboModuleRegistry, 'get').mockReturnValue(null);
    ReactNative.NativeModules.ShareMenu = fakes.ShareMenu;
    ReactNative.NativeModules.ShareMenuReactView = fakes.ShareMenuReactView;
  });
});
