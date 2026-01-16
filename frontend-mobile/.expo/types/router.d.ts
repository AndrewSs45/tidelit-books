/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string = string> extends Record<string, unknown> {
      StaticRoutes: `/` | `/(tabs)` | `/(tabs)/books` | `/(tabs)/books/` | `/(tabs)/favorites` | `/(tabs)/favorites/` | `/_sitemap` | `/books` | `/books/` | `/favorites` | `/favorites/`;
      DynamicRoutes: `/(tabs)/books/${Router.SingleRoutePart<T>}` | `/books/${Router.SingleRoutePart<T>}`;
      DynamicRouteTemplate: `/(tabs)/books/[id]` | `/books/[id]`;
    }
  }
}
