import { Settings } from '@helgoland/core';

export const environment = {
  production: true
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
