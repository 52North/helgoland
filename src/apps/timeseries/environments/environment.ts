import { Settings } from '@helgoland/core';

// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: false
};

export let settings: Settings;

export function loadSettings(): Promise<Settings> {
  return new Promise<Settings>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', './assets/config/settings.json');
    xhr.onload = () => {
      if (xhr.status === 200) {
        try {
          settings = JSON.parse(xhr.responseText);
        } catch (e) {
          reject('Cannot parse configuration: ' + e);
          return;
        }
        resolve(settings);
      } else {
        reject('Cannot load configuration');
      }
    };
    xhr.onerror = () => {
      reject('Cannot load configuration');
    };
    xhr.send();
  });
}

export const settingsPromise = loadSettings();
