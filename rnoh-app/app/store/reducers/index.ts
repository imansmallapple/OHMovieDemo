import { combineReducers } from "redux";
import user from "./user";
import config from "./config";
import maps from "./maps";
import schedule from "./schedule";
import sessions from "./sessions";
import notifications from "./notifications";
import filter from "./filter";
import videos from "./videos";
import navigation from "./navigation";
import friendsSchedules from "./friendsSchedules";

export default combineReducers({
  user,
  config,
  maps,
  schedule,
  sessions,
  notifications,
  filter,
  videos,
  navigation,
  friendsSchedules,
  // We will add more reducers here as we progress
});
