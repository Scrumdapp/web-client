import { useEffect } from "react";
import {
  StompdappListener,
  StompdappSubscriberProducerFactory,
} from "./stompdappSubscriberFactory";
import { useStompdapp } from "./stompdappContext";

export interface UseStompdappSubscriptionFlags {
  doListen?: boolean;
}

export function useStompdappSubscription<TOutput>(
  producerFactory: StompdappSubscriberProducerFactory<TOutput>,
  callback: StompdappListener<TOutput>,
  flags: UseStompdappSubscriptionFlags = {
    doListen: true,
  },
) {
  const ctx = useStompdapp();

  useEffect(() => {
    if (!flags.doListen) return;
    const subscriber = producerFactory(callback);
    ctx.subscribe(subscriber);
    return () => ctx.unsubscribe(subscriber);
  }, [producerFactory.identity, flags.doListen]);
}
