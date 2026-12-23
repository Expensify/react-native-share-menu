#import <React/RCTBridgeModule.h>
#import <React/RCTEventEmitter.h>

@interface RCT_EXTERN_MODULE(ShareMenu, RCTEventEmitter)

RCT_EXTERN_METHOD(getSharedText:(RCTResponseSenderBlock)callback)

@end

// Only present when codegen ran for this target; a legacy-architecture install
// keeps the RCT_EXTERN_MODULE registration above and nothing else.
#if __has_include(<RNShareMenuSpec/RNShareMenuSpec.h>)
#import <RNShareMenuSpec/RNShareMenuSpec.h>

@interface ShareMenu (RNShareMenuTurboModule) <RCTTurboModule>
@end

@implementation ShareMenu (RNShareMenuTurboModule)

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
  return std::make_shared<facebook::react::NativeShareMenuSpecJSI>(params);
}

@end
#endif
