import { BasePaginateParams } from "./base";

export interface BranchesRes {
  name: string;
  latitude: number;
  longitude: number;
  status: number;
  id: string;
  country_id: string;
  company?: {
    id: string;
    name: string;
    order_from: string;
    order_to: string;
  };

  country_ids?: string[];
  is_factory?: number;
  country?: { id: string; name: string; timezone?: string };
}

export interface BranchParams extends BasePaginateParams {
  country_id?: string | string[];
  name?: string;
  enabled?: boolean;
  status?: number;
  district_id?: string;
}
export interface BranchRes {
  name: string;
  latitude: number;
  longitude: number;
  status: number;
  status_tasker: number;
  country?: {
    name: string;
    iiko_username: string;
    iiko_password: string;
    status: number;
    iiko_base_url: string;
    id: string;
    created_at: string;
    timezone: string;
  };
  company_id: string;
  id: string;
  country_id: string;
  district_id: string;
  manager_id: string;
  working_hours: string;
  address: string;
  warehouse?: {
    id: string;
    name: string;
    origin: number;
    status: number;
  }[];
  users?: {
    user?: {
      id: string;
      full_name: string;
      username: string;
    };
  }[];
  manager?: {
    id: string;
    full_name: string;
    username: string;
  };
  is_factory: number;
  territorial_manager?: {
    id: string;
    full_name: string;
    username: string;
    job_name: string;
    phone_number: string;
    tg_username: string;
  };
  upravlayushiy?: {
    id: string;
    full_name: string;
    username: string;
    job_name: string;
    phone_number: string;
    tg_username: string;
  };
}

export interface GeocoderTypes {
  data: {
    response: {
      GeoObjectCollection: {
        metaDataProperty: {
          GeocoderResponseMetaData: {
            Point: {
              pos: string;
            };
            request: string;
            results: string;
            found: string;
          };
        };
        featureMember: [
          {
            GeoObject: {
              metaDataProperty: {
                GeocoderMetaData: {
                  precision: string;
                  text: string;
                  kind: string;
                  Address: {
                    country_code: string;
                    formatted: string;
                    Components: [
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                    ];
                  };
                  AddressDetails: {
                    Country: {
                      AddressLine: string;
                      CountryNameCode: string;
                      CountryName: string;
                      AdministrativeArea: {
                        AdministrativeAreaName: string;
                        Locality: {
                          LocalityName: string;
                          Thoroughfare: {
                            ThoroughfareName: string;
                            Premise: {
                              PremiseNumber: string;
                            };
                          };
                        };
                      };
                    };
                  };
                };
              };
              name: string;
              description: string;
              boundedBy: {
                Envelope: {
                  lowerCorner: string;
                  upperCorner: string;
                };
              };
              uri: string;
              Point: {
                pos: string;
              };
            };
          },
          {
            GeoObject: {
              metaDataProperty: {
                GeocoderMetaData: {
                  precision: string;
                  text: string;
                  kind: string;
                  Address: {
                    country_code: string;
                    formatted: string;
                    Components: [
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                    ];
                  };
                  AddressDetails: {
                    Country: {
                      AddressLine: string;
                      CountryNameCode: string;
                      CountryName: string;
                      AdministrativeArea: {
                        AdministrativeAreaName: string;
                        Locality: {
                          LocalityName: string;
                          Thoroughfare: {
                            ThoroughfareName: string;
                          };
                        };
                      };
                    };
                  };
                };
              };
              name: string;
              description: string;
              boundedBy: {
                Envelope: {
                  lowerCorner: string;
                  upperCorner: string;
                };
              };
              uri: string;
              Point: {
                pos: string;
              };
            };
          },
          {
            GeoObject: {
              metaDataProperty: {
                GeocoderMetaData: {
                  precision: string;
                  text: string;
                  kind: string;
                  Address: {
                    country_code: string;
                    formatted: string;
                    Components: [
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                    ];
                  };
                  AddressDetails: {
                    Country: {
                      AddressLine: string;
                      CountryNameCode: string;
                      CountryName: string;
                      AdministrativeArea: {
                        AdministrativeAreaName: string;
                        Locality: {
                          LocalityName: string;
                          DependentLocality: {
                            DependentLocalityName: string;
                            DependentLocality: {
                              DependentLocalityName: string;
                            };
                          };
                        };
                      };
                    };
                  };
                };
              };
              name: string;
              description: string;
              boundedBy: {
                Envelope: {
                  lowerCorner: string;
                  upperCorner: string;
                };
              };
              uri: string;
              Point: {
                pos: string;
              };
            };
          },
          {
            GeoObject: {
              metaDataProperty: {
                GeocoderMetaData: {
                  precision: string;
                  text: string;
                  kind: string;
                  Address: {
                    country_code: string;
                    formatted: string;
                    Components: [
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                    ];
                  };
                  AddressDetails: {
                    Country: {
                      AddressLine: string;
                      CountryNameCode: string;
                      CountryName: string;
                      AdministrativeArea: {
                        AdministrativeAreaName: string;
                        Locality: {
                          LocalityName: string;
                          DependentLocality: {
                            DependentLocalityName: string;
                          };
                        };
                      };
                    };
                  };
                };
              };
              name: string;
              description: string;
              boundedBy: {
                Envelope: {
                  lowerCorner: string;
                  upperCorner: string;
                };
              };
              uri: string;
              Point: {
                pos: string;
              };
            };
          },
          {
            GeoObject: {
              metaDataProperty: {
                GeocoderMetaData: {
                  precision: string;
                  text: string;
                  kind: string;
                  Address: {
                    country_code: string;
                    formatted: string;
                    Components: [
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                    ];
                  };
                  AddressDetails: {
                    Country: {
                      AddressLine: string;
                      CountryNameCode: string;
                      CountryName: string;
                      AdministrativeArea: {
                        AdministrativeAreaName: string;
                        Locality: {
                          LocalityName: string;
                        };
                      };
                    };
                  };
                };
              };
              name: string;
              description: string;
              boundedBy: {
                Envelope: {
                  lowerCorner: string;
                  upperCorner: string;
                };
              };
              uri: string;
              Point: {
                pos: string;
              };
            };
          },
          {
            GeoObject: {
              metaDataProperty: {
                GeocoderMetaData: {
                  precision: string;
                  text: string;
                  kind: string;
                  Address: {
                    country_code: string;
                    formatted: string;
                    Components: [
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                    ];
                  };
                  AddressDetails: {
                    Country: {
                      AddressLine: string;
                      CountryNameCode: string;
                      CountryName: string;
                      AdministrativeArea: {
                        AdministrativeAreaName: string;
                      };
                    };
                  };
                };
              };
              name: string;
              description: string;
              boundedBy: {
                Envelope: {
                  lowerCorner: string;
                  upperCorner: string;
                };
              };
              uri: string;
              Point: {
                pos: string;
              };
            };
          },
          {
            GeoObject: {
              metaDataProperty: {
                GeocoderMetaData: {
                  precision: string;
                  text: string;
                  kind: string;
                  Address: {
                    country_code: string;
                    formatted: string;
                    Components: [
                      {
                        kind: string;
                        name: string;
                      },
                      {
                        kind: string;
                        name: string;
                      },
                    ];
                  };
                  AddressDetails: {
                    Country: {
                      AddressLine: string;
                      CountryNameCode: string;
                      CountryName: string;
                      AdministrativeArea: {
                        AdministrativeAreaName: string;
                      };
                    };
                  };
                };
              };
              name: string;
              description: string;
              boundedBy: {
                Envelope: {
                  lowerCorner: string;
                  upperCorner: string;
                };
              };
              uri: string;
              Point: {
                pos: string;
              };
            };
          },
          {
            GeoObject: {
              metaDataProperty: {
                GeocoderMetaData: {
                  precision: string;
                  text: string;
                  kind: string;
                  Address: {
                    country_code: string;
                    formatted: string;
                    Components: [
                      {
                        kind: string;
                        name: string;
                      },
                    ];
                  };
                  AddressDetails: {
                    Country: {
                      AddressLine: string;
                      CountryNameCode: string;
                      CountryName: string;
                    };
                  };
                };
              };
              name: string;
              boundedBy: {
                Envelope: {
                  lowerCorner: string;
                  upperCorner: string;
                };
              };
              uri: string;
              Point: {
                pos: string;
              };
            };
          },
        ];
      };
    };
  };
}

export interface AddressByLatParams {
  enabled?: boolean;
  geocode?: any;
  uri?: string;
}
