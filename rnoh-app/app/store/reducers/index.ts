import { combineReducers } from "redux";
import user from "./user";
import config from "./config";
import maps from "./maps";
import schedule from "./schedule";
import sessions from "./sessions";
import notifications from "./notifications";
import filter from "./filter";

export default combineReducers({
  user,
  config,
  maps,
  schedule,
  sessions,
  notifications,
  filter,
  // We will add more reducers here as we progress
});
