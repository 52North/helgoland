import { of, throwError } from 'rxjs';

import { BasicAuthInformerImplService } from './basic-auth-informer-impl.service';

describe('BasicAuthInformerImplService', () => {

  function createService(modalResult: Promise<any>, authResult?: any) {
    const modalService: any = {
      open: () => ({
        componentInstance: {},
        result: modalResult
      })
    };
    const basicAuthSrvc: any = {
      auth: () => authResult
    };
    return new BasicAuthInformerImplService(basicAuthSrvc, modalService);
  }

  it('emits false and completes when the modal is dismissed (close button / Escape)', (done) => {
    const service = createService(Promise.reject('Cross click'));
    service.doBasicAuth('https://example.org/api/').subscribe(
      (result) => {
        expect(result).toBe(false);
      },
      done.fail,
      () => done()
    );
  });

  it('emits false and completes when the modal is cancelled', (done) => {
    const service = createService(Promise.resolve(undefined));
    service.doBasicAuth('https://example.org/api/').subscribe(
      (result) => {
        expect(result).toBe(false);
      },
      done.fail,
      () => done()
    );
  });

  it('emits true after successful authentication', (done) => {
    const service = createService(
      Promise.resolve({ username: 'user', password: 'secret' }),
      of('token')
    );
    service.doBasicAuth('https://example.org/api/').subscribe(
      (result) => {
        expect(result).toBe(true);
      },
      done.fail,
      () => done()
    );
  });

  it('emits false when authentication fails', (done) => {
    const service = createService(
      Promise.resolve({ username: 'user', password: 'wrong' }),
      throwError(new Error('401'))
    );
    service.doBasicAuth('https://example.org/api/').subscribe(
      (result) => {
        expect(result).toBe(false);
      },
      done.fail,
      () => done()
    );
  });
});
