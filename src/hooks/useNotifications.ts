import { useDispatch } from "react-redux";
import { NotificationActions } from "../redux/slices/notificationSlice";

export const useNotification = () => {
  const dispatch = useDispatch();
  const displayNotification = (notification: any) => {
    dispatch(NotificationActions.addNotification(notification));
  };
  const clearNotification = () => {
    dispatch(NotificationActions.clearNotification());
  };
  return { displayNotification, clearNotification };
};