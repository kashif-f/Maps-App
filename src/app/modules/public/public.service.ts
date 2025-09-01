import { ResponseModel, MapSettingsModel, AreaModel } from './public.types';
import { environment } from './../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PublicService {
  baseUrl = environment.apiUrl;
  constructor(private http: HttpClient) { }

  // Map Settings
  getMapSettings():Observable<ResponseModel>{
    return this.http.get<ResponseModel>(this.baseUrl + 'MapSettings');
  }
  updateMapSettings(request: MapSettingsModel):Observable<ResponseModel>{
    return this.http.put<ResponseModel>(this.baseUrl + 'MapSettings',request);
  }

  // Areas
  getAreas():Observable<ResponseModel>{
    return this.http.get<ResponseModel>(this.baseUrl + 'Areas');
  }

  addAreas(request: AreaModel):Observable<ResponseModel>{
    return this.http.post<ResponseModel>(this.baseUrl + 'Areas',request);
  }
  updateAreas(request: AreaModel):Observable<ResponseModel>{
    return this.http.put<ResponseModel>(this.baseUrl + 'Areas',request);
  }

  deleteAreas(request: string):Observable<ResponseModel>{
    return this.http.delete<ResponseModel>(this.baseUrl + 'Areas',{
      params: {
        Id: request
      }
    });
  }
  getAreasById(request: string):Observable<ResponseModel>{
    return this.http.get<ResponseModel>(this.baseUrl + 'Areas/GetById',{
      params: {
        Id: request
      }
    });
  }
}
