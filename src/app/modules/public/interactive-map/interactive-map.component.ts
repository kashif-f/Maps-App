import { map } from 'rxjs';
import { PublicService } from './../public.service';
import { POIModel, ResponseModel } from './../public.types';
import { Component, OnInit, ViewChild } from '@angular/core';
import { GoogleMap } from '@angular/google-maps';
@Component({
  selector: 'app-interactive-map',
  templateUrl: './interactive-map.component.html',
  styleUrls: ['./interactive-map.component.css']
})
export class InteractiveMapComponent implements OnInit {
  @ViewChild(GoogleMap, { static: false }) map!: GoogleMap;
  mapZoom = 18;
  mapStyle: google.maps.MapTypeStyle[] =
  [
      { elementType: "geometry", stylers: [{ color: "#ebe3cd" }] },
      { elementType: "labels.text.fill", stylers: [{ visibility: "off" },{ color: "#523735" }] },
      { elementType: "labels.text.stroke", stylers: [{ visibility: "off" },{ color: "#f5f1e6" }] },
      {
        featureType: "administrative",
        stylers: [{ visibility: "off" },{ color: "#c9b2a6" }],
      },
      {
        featureType: "landscape.natural",
        elementType: "geometry",
        stylers: [{ color: "#dfd2ae" }],
      },
      {
        featureType: "poi",
        stylers: [{ visibility: "off" },{ color: "#dfd2ae" }],
      },
      {
        featureType: "transit",
        stylers: [{ visibility: "off" }],
      },
      {
        featureType: "road",
        stylers: [{ visibility: "off" },{ color: "#f5f1e6" }],
      },
      {
        featureType: "water",
        elementType: "geometry.fill",
        stylers: [{ visibility: "on" }, { color: "#003366" }],
      },
      {
        featureType: "water",
        elementType: "labels.text.fill",
        stylers: [{ color: "#92998d" }],
      },
    ];
  // [

  //   {
  //     featureType: "water",
  //     elementType: "geometry",
  //     stylers: [{ visibility: "on" }, { color: "#003366" }],
  //   },
  // ];
  markers: any[] = [];
  center = {
    lat: 33.5615146,
    lng: 73.0212064
  };
  mapOptions: google.maps.MapOptions = {
    disableDefaultUI: true,
    keyboardShortcuts: false,
    mapTypeId: 'terrain', //'satellite'
    styles: this.mapStyle,
    center: {
      lat: 33.7458095,// 33.5615146,
      lng: 73.0882621//73.0212064
    }
  };
  poiList: POIModel[] = [];
  boundaries!: any[];
  constructor(private _api: PublicService) {
    this.getSettings();
    setTimeout(() => {
      this.map.googleMap?.addListener('idle', () => {
        if(!this.boundaries){
          this.fetchBoundaries();
        }
      });
      this.map.googleMap?.addListener('click', (event) => {
        console.log('Map Clicked');
      });
    }, 100);


  }

  ngOnInit(): void {
    this.addMarker();
  }

  addMarker(): void {
    this.markers.push({
      position: {
        lat: this.center.lat + ((Math.random() - 0.5) * 2) / 10,
        lng: this.center.lng + ((Math.random() - 0.5) * 2) / 10,
      },
      label: {
        color: 'red',
        text: 'Marker label ' + (this.markers.length + 1),
      },
      title: 'Marker title ' + (this.markers.length + 1),
      options: { animation: google.maps.Animation.BOUNCE },
    });
  }
  getSettings(): void {
    this._api.getMapSettings().subscribe((response: ResponseModel) => {
      if (response.success) {
        this.center = {
          lat: response.data.mapCenter.latitude,
          lng:response.data.mapCenter.longitude
        };
        this.mapZoom = 18;//parseInt(response.data.mapZoom);
      }
      else {
        console.log(response.message);
      }
    }, (error) => {
      console.log(error);
    });
  }
  fetchBoundaries(): void{
    this._api.getAreas().subscribe((response: ResponseModel)=>{
      if(response.success){
        this.boundaries = response.data.map((x:any)=>{
          return new google.maps.Polygon({
            paths: JSON.parse(x.areaPath.replace('""','').replace(' ','').replace(/lat/g,'"lat"').replace(/lng/g,'"lng"')),
            strokeColor: "#0000FF",
            strokeOpacity: 0.6,
            strokeWeight: 2,
            fillColor: "#0000FF",
            fillOpacity: 0.1,
            map: this.map.googleMap});
        });
        console.log(this.boundaries);
      }
      else{
        console.log(response.message);
      }
    },(error)=>{
      console.log(error);
    });
  }
}
