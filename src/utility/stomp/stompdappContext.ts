import { Client, IFrame } from "@stomp/stompjs";
import { createContext, useContext } from "react";
import { EventChannel } from "../../js/events/eventChannel";
import {
  StompdappSubscriber,
  StompdappSubscriberStatus,
} from "./stompdappSubscription";

export class StompdappClient {
  readonly endpoint: string;
  readonly initialHeaders: Record<string, string>;

  readonly onConnected = new EventChannel<IFrame>();
  readonly onDisconnected = new EventChannel<IFrame>();

  private client: Client | null = null;
  private subscriptions: Set<StompdappSubscriber> = new Set();

  constructor(endpoint: string, headers: Record<string, string>) {
    this.endpoint = endpoint;
    this.initialHeaders = headers;
  }

  subscribe(subscription: StompdappSubscriber) {
    if (this.subscriptions.has(subscription)) return;
    this.subscriptions.add(subscription);
    this.subscribeToTopic(subscription);
  }

  unsubscribe(subscription: StompdappSubscriber) {
    if (!this.subscriptions.has(subscription)) return;
    this.unsubscribeFromTopic(subscription);
    this.subscriptions.delete(subscription);
  }

  init() {
    if (this.client) return;
    const client = (this.client = new Client({
      brokerURL: this.endpoint,
      connectHeaders: this.initialHeaders,
    }));

    client.onConnect = (frame) => {
      this.subscriptions.forEach((it) => this.subscribeToTopic(it));
      this.onConnected.emit(frame);
    };
    client.onDisconnect = (frame) => {
      this.markAllDisconnected();
      this.onDisconnected.emit(frame);
    };
    client.onWebSocketClose = () => this.markAllDisconnected();

    client.activate();
  }

  cleanup() {
    if (!this.client) return;
    const client = this.client;
    this.client = null;
    this.markAllDisconnected();
    client.deactivate();
  }

  private subscribeToTopic(subscription: StompdappSubscriber) {
    if (!this.client?.connected) return;
    if (subscription.status === StompdappSubscriberStatus.Subscribed) return;

    subscription.subscription = this.client.subscribe(
      subscription.topic,
      subscription.handeCallback.bind(subscription),
      subscription.headers,
    );
    subscription.status = StompdappSubscriberStatus.Subscribed;
  }

  private unsubscribeFromTopic(subscription: StompdappSubscriber) {
    if (
      this.client?.connected &&
      subscription.status === StompdappSubscriberStatus.Subscribed
    ) {
      subscription.subscription?.unsubscribe();
    }
    subscription.subscription = null;
    subscription.status = StompdappSubscriberStatus.Unsubscribed;
  }

  private markAllDisconnected() {
    this.subscriptions.forEach((it) => {
      it.subscription = null;
      it.status = StompdappSubscriberStatus.ClientDisconnected;
    });
  }
}

export const stompdappContext = createContext<StompdappClient | null>(null);

export function useStompdapp() {
  return useContext(stompdappContext)!;
}
