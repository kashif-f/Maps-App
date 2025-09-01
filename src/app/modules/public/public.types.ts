export interface AreaModel{
  areaId: string;
  areaName: string;
  areaPath: string;
  areaLat: number;
  areaLng: number;
}

export interface POIModel{
  poiId: string;
  poiLabel: string;
  poiDateTime: string;
  poiIsActive: boolean;
  poiLat: number;
  poiLng: number;
  poiType: string;
  poiTypeId: string;
  poiArea: string;
  poiAreaId: string;
  poiIcon: string;
  poiIconId: string;
}

export interface POITypeModel{
  poiTypeId: string;
  poiTypeName: string;
  poiTypeIsActive: boolean;
  poiTypeIconId: string;
  poiTypeIcon: string;
}

export interface POIIconModel{
  poiIconId: string;
  poiIconLabel: string;
  poiIconThumbnail: string;
}

export interface MapSettingsModel{
  mapKey: string;
  mapZoom: string;
  mapType: string;
}
export interface ResponseModel{
  data: any;
  success: boolean;
  message: string;
}
