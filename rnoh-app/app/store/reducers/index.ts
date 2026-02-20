import { combineReducers } from "redux";
import user from "./user";
import config from "./config";
import maps from "./maps";
import schedule from "./schedule";

export default combineReducers({
  user,
  config,
  maps,
  schedule,
  // We will add more reducers here as we progress
});
