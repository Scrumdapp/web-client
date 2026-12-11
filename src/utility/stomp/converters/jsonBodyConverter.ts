import { IFrame } from "@stomp/stompjs";
import { StompdappListener } from "../stompdappSubscriberFactory";
import { StompdappSubscribtionCallback } from "../stompdappSubscription";

export function jsonBodyConverter<T>(
  listener: StompdappListener<T>,
): StompdappSubscribtionCallback {
  return (frame: IFrame) => {
    if (!("content-type" in frame.headers))
      throw new Error("Content-type header was not found in the body");
    if (frame.headers["content-type"].toLowerCase() != "application/json")
      throw new Error("Body is not of type application/json");
    const json = JSON.parse(frame.body);
    console.log(json)
    listener(json as T);
  };
}
