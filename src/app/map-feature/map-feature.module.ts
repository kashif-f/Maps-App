import { HttpClient, HttpClientModule, HttpClientJsonpModule } from '@angular/common/http';
import { InjectionToken, ModuleWithProviders, NgModule } from '@angular/core';
import { GoogleMapsModule } from '@angular/google-maps';
import { Observable, shareReplay, map, catchError, of } from 'rxjs';

export const MAP_API_KEY = new InjectionToken<string>('Google Maps API Key');
export const MAP_API_LOADED = new InjectionToken<Observable<boolean>>('Google Maps API Loaded');

function loadMapApi(httpClient: HttpClient, apiKey: string) {
  let url = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;

  return httpClient.jsonp(url, 'callback').pipe(
    shareReplay({bufferSize: 1, refCount: true}),
    map(() => true),
    catchError(e => {
      console.log(e);
      return of(false);
    })
  );
}

@NgModule({
  declarations: [],
  imports: [HttpClientModule, HttpClientJsonpModule],
  exports: [GoogleMapsModule]
})
export class MapFeatureModule {
  static forRoot(apiKey: string): ModuleWithProviders<MapFeatureModule> {
    return {
      ngModule: MapFeatureModule,
      providers: [
        {provide: MAP_API_KEY, useValue: apiKey},
        {provide: MAP_API_LOADED, useFactory: loadMapApi, deps: [HttpClient, MAP_API_KEY]}
      ]
    }
  }
 }
