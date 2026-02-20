import { Action } from "../actions/types";

export type ConfigState = {
  wifiNetwork: string;
  wifiPassword: string;
  appLinkURL: string;
  appInvitePreviewImageURL: string;
  sessionURLTemplate: string;
  thirdPartyNotices: string;
  manageBookingsURL: string;
};

const initialState: ConfigState = {
  wifiNetwork: "",
  wifiPassword: "",
  appLinkURL: "https://www.fbf8.com/",
  appInvitePreviewImageURL: "",
  sessionURLTemplate: "https://www.fbf8.com/schedule/session/{slug}",
  thirdPartyNotices: "",
  manageBookingsURL: "https://demos.fbf8.com/manage-reservations",
};

function config(state: ConfigState = initialState, action: Action): ConfigState {
  if (action.type === "LOADED_CONFIG") {
    const { config: remoteConfig } = action;
    // F8 original used Parse objects (remoteConfig.get('key'))
    // We'll adapt to regular objects
    return {
      ...state,
      wifiNetwork: remoteConfig.wifiNetwork || state.wifiNetwork,
      wifiPassword: remoteConfig.wifiPassword || state.wifiPassword,
      appLinkURL: remoteConfig.appLinkURL || state.appLinkURL,
      appInvitePreviewImageURL:
        remoteConfig.appInvitePreviewImageURL || state.appInvitePreviewImageURL,
      sessionURLTemplate:
        remoteConfig.sessionURLTemplate || state.sessionURLTemplate,
      manageBookingsURL:
        remoteConfig.manageBookingsURL || state.manageBookingsURL,
    };
  }

  return state;
}

export default config;
