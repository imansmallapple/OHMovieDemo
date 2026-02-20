import { combineReducers } from "redux";
import user from "./user";
import config from "./config";
import maps from "./maps";

export default combineReducers({
  user,
  config,
  maps,
  // We will add more reducers here as we progress
});
