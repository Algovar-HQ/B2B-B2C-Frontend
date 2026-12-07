// coding-standard: maintained
import {
  siAmericanexpress,
  siApplepay,
  siDinersclub,
  siDiscover,
  siFacebook,
  siGooglepay,
  siInstagram,
  siJcb,
  siMastercard,
  siPaypal,
  siTiktok,
  siVisa,
  siX,
  siYoutube,
  type SimpleIcon,
} from "simple-icons";

/** Logos by the name used in the footer content. A name without one is shown as text. */
export const brandIcons: Record<string, SimpleIcon | undefined> = {
  Visa: siVisa,
  Mastercard: siMastercard,
  "American Express": siAmericanexpress,
  "Apple Pay": siApplepay,
  PayPal: siPaypal,
  "Google Pay": siGooglepay,
  Discover: siDiscover,
  "Diners Club": siDinersclub,
  JCB: siJcb,
  Facebook: siFacebook,
  X: siX,
  Instagram: siInstagram,
  YouTube: siYoutube,
  TikTok: siTiktok,
};
