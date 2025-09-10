/* eslint-disable */
const root = {
  "siteUrl": "/",
  "build": {
    "successUrl": "",
    "failureUrl": ""
  },
  "cookie": {
    "attributes": []
  },
  "localStore": {
    "prefix": "mfox"
  },
  "i18n": {
    "locale": "en",
    "supports": [
      "en"
    ]
  }
}

// inject root
export default function injector(config: any) {
    config.root=root;
}
