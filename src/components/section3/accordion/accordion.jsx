import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import styles from "./accordion.module.scss";

export default function AccordionDemo() {
  return (
    <Accordion.Root className={styles.AccordionRoot}>
      <Accordion.Item value="item-1" className={styles.AccordionItem}>
        <Accordion.Header className={styles.AccordionHeader}>
          <Accordion.Trigger className={styles.AccordionTrigger}>
            Unified Strategy, Maximum Impact
            <ChevronDownIcon className={styles.AccordionChevron} aria-hidden />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content className={styles.AccordionContent}>
          Stop juggling multiple vendors. Our integrated platform 
          ensures your message stays consistent across every 
          voter touchpoint—saving you time, money, and 
          headaches.
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="item-2" className={styles.AccordionItem}>
        <Accordion.Header className={styles.AccordionHeader}>
          <Accordion.Trigger className={styles.AccordionTrigger}>
            Built for Political Success
            <ChevronDownIcon className={styles.AccordionChevron} aria-hidden />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content className={styles.AccordionContent}>
          lorem ipsum
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="item-3" className={styles.AccordionItem}>
        <Accordion.Header className={styles.AccordionHeader}>
          <Accordion.Trigger className={styles.AccordionTrigger}>
            Scale your Race
            <ChevronDownIcon className={styles.AccordionChevron} aria-hidden />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content className={styles.AccordionContent}>
          Lorem ipsum
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
}
