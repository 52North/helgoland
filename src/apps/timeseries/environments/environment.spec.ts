import { loadSettings } from './environment';

describe('loadSettings', () => {
  const realXHR = window.XMLHttpRequest;
  let fake: any;

  function installFake(respond: (xhr: any) => void) {
    fake = class {
      status = 0;
      responseText = '';
      onload: any;
      onerror: any;
      open() { }
      send() { setTimeout(() => respond(this), 0); }
    };
    (window as any).XMLHttpRequest = fake;
  }

  afterEach(() => {
    (window as any).XMLHttpRequest = realXHR;
  });

  it('resolves with the parsed settings on HTTP 200', (done) => {
    installFake((xhr) => {
      xhr.status = 200;
      xhr.responseText = '{"defaultProvider": {"serviceID": "1"}}';
      xhr.onload();
    });
    loadSettings().then((settings: any) => {
      expect(settings.defaultProvider.serviceID).toBe('1');
      done();
    }, done.fail);
  });

  it('rejects instead of hanging when settings.json is malformed', (done) => {
    installFake((xhr) => {
      xhr.status = 200;
      xhr.responseText = '{invalid json';
      xhr.onload();
    });
    loadSettings().then(
      () => done.fail('expected rejection for malformed settings.json'),
      (err) => {
        expect(String(err)).toContain('Cannot parse configuration');
        done();
      });
  });

  it('rejects instead of hanging on a network error', (done) => {
    installFake((xhr) => {
      if (xhr.onerror) { xhr.onerror(); }
    });
    loadSettings().then(
      () => done.fail('expected rejection on network error'),
      (err) => {
        expect(String(err)).toContain('Cannot load configuration');
        done();
      });
  });

  it('rejects on a non-200 response', (done) => {
    installFake((xhr) => {
      xhr.status = 404;
      xhr.onload();
    });
    loadSettings().then(
      () => done.fail('expected rejection on HTTP 404'),
      (err) => {
        expect(String(err)).toContain('Cannot load configuration');
        done();
      });
  });
});
