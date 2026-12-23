import type {TurboModule} from 'react-native';
import {TurboModuleRegistry} from 'react-native';
import type {UnsafeObject} from 'react-native/Libraries/Types/CodegenTypes';

export interface Spec extends TurboModule {
  dismissExtension(error: string | null): void;
  openApp(): void;
  continueInApp(extraData: UnsafeObject | null): void;
  data(): Promise<UnsafeObject>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('ShareMenuReactView');
