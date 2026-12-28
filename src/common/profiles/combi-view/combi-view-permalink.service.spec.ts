import { of } from 'rxjs';

import { ProfilesCombiViewPermalink } from './combi-view-permalink.service';

describe('ProfilesCombiViewPermalink', () => {

    let addDataset: jasmine.Spy;
    let removeAllDatasets: jasmine.Spy;

    function validate(params: object) {
        addDataset = jasmine.createSpy('addDataset');
        removeAllDatasets = jasmine.createSpy('removeAllDatasets');
        const route: any = { queryParams: of(params) };
        const combiSrvc: any = { addDataset, removeAllDatasets };
        const color: any = { getColor: () => '#ff0000' };
        new ProfilesCombiViewPermalink(route, combiSrvc, color).validatePeramlink();
    }

    it('applies a valid time parameter', () => {
        validate({ id: 'some-id', time: '1577836800000' });
        expect(removeAllDatasets).toHaveBeenCalledTimes(1);
        expect(addDataset).toHaveBeenCalledTimes(1);
        const options = addDataset.calls.mostRecent().args[1];
        expect(options[0].timestamp).toBe(1577836800000);
    });

    it('keeps the saved selection when the time parameter is blank', () => {
        validate({ id: 'some-id', time: ' ' });
        expect(removeAllDatasets).not.toHaveBeenCalled();
        expect(addDataset).not.toHaveBeenCalled();
    });

    it('keeps the saved selection when the time parameter is not numeric', () => {
        validate({ id: 'some-id', time: 'abc' });
        expect(removeAllDatasets).not.toHaveBeenCalled();
        expect(addDataset).not.toHaveBeenCalled();
    });
});
