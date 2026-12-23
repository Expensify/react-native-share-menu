#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(ShareMenuReactView, NSObject)

RCT_EXTERN_METHOD(data:(RCTPromiseResolveBlock)resolver reject:(RCTPromiseRejectBlock)rejecter)

RCT_EXTERN_METHOD(dismissExtension:(NSString *)error)

RCT_EXTERN_METHOD(openApp)

RCT_EXTERN_METHOD(continueInApp:(NSDictionary *)extraData)

@end

// Only present when codegen ran for this target; a legacy-architecture install
// keeps the RCT_EXTERN_MODULE registration above and nothing else.
#if __has_include(<RNShareMenuSpec/RNShareMenuSpec.h>)
#import <RNShareMenuSpec/RNShareMenuSpec.h>

@interface ShareMenuReactView (RNShareMenuTurboModule) <RCTTurboModule>
@end

@implementation ShareMenuReactView (RNShareMenuTurboModule)

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
  return std::make_shared<facebook::react::NativeShareMenuReactViewSpecJSI>(params);
}

@end
#endif
