/**
 * Escapes special characters for WiFi QR Code URI
 * Special characters: \ , ; : "
 */
export const escapeWifiString = (str) => {
  if (!str) return "";
  return str.replace(/([\\,;:"])/g, "\\$1");
};

/**
 * Generates the WiFi URI string
 * Format: WIFI:T:<encryption>;S:<ssid>;P:<password>;H:<hidden>;;
 */
export const generateWifiUri = ({ ssid, password, encryption, hidden }) => {
  const escapedSsid = escapeWifiString(ssid);
  const escapedPassword = encryption !== "nopass" ? escapeWifiString(password) : "";
  
  let uri = `WIFI:S:${escapedSsid};`;
  
  if (encryption && encryption !== "nopass") {
    uri += `T:${encryption};`;
    if (password) {
      uri += `P:${escapedPassword};`;
    }
  } else {
    uri += `T:nopass;`;
  }
  
  if (hidden) {
    uri += `H:true;`;
  }
  
  uri += ";";
  return uri;
};
