import { of } from 'rxjs';

import { ProfilesCombiViewPermalink } from './combi-view-permalink.service';

describe('ProfilesCombiViewPermalink', () => {

    let addDataset: jasmine.Spy;
    let removeAllDatasets: jasmine.Spy;

    function validate(id: string, time: string) {
        addDataset = jasmine.createSpy('addDataset');
        removeAllDatasets = jasmine.createSpy('removeAllDatasets');
        const combiSrvc: any = { addDataset, removeAllDatasets };
        const route: any = { queryParams: of({ id, time }) };
        const color: any = { getColor: () => '#ff0000' };
        new ProfilesCombiViewPermalink(route, combiSrvc, color).validatePeramlink();
    }

    it('applies a valid id and time', () => {
        validate('some-id', '1000');
        expect(removeAllDatasets).toHaveBeenCalledTimes(1);
        expect(addDataset).toHaveBeenCalledTimes(1);
        expect(addDataset.calls.argsFor(0)[0]).toBe('some-id');
        expect(addDataset.calls.argsFor(0)[1][0].timestamp).toBe(1000);
    });

    it('keeps the saved selection when the time is not a number', () => {
        validate('some-id', 'abc');
        expect(removeAllDatasets).not.toHaveBeenCalled();
        expect(addDataset).not.toHaveBeenCalled();
    });
});
