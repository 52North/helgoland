import { of } from 'rxjs';

import { ProfilesDiagramPermalink } from './diagram-permalink.service';

describe('ProfilesDiagramPermalink', () => {

    let addDataset: jasmine.Spy;
    let removeAllDatasets: jasmine.Spy;

    function validate(params: object) {
        addDataset = jasmine.createSpy('addDataset');
        removeAllDatasets = jasmine.createSpy('removeAllDatasets');
        const route: any = { queryParams: of(params) };
        const profilesSrvc: any = { addDataset, removeAllDatasets };
        const color: any = { getColor: () => '#ff0000' };
        new ProfilesDiagramPermalink(profilesSrvc, route, color).validatePeramlink();
    }

    it('applies valid profile timestamps', () => {
        validate({ profiles: 'some-id|1577836800000_1577923200000' });
        expect(removeAllDatasets).toHaveBeenCalledTimes(1);
        expect(addDataset).toHaveBeenCalledTimes(1);
        const options = addDataset.calls.mostRecent().args[1];
        expect(options.map((o: any) => o.timestamp)).toEqual([1577836800000, 1577923200000]);
    });

    it('drops non-numeric timestamps instead of persisting NaN options', () => {
        validate({ profiles: 'some-id|abc_1577923200000' });
        expect(addDataset).toHaveBeenCalledTimes(1);
        const options = addDataset.calls.mostRecent().args[1];
        expect(options.map((o: any) => o.timestamp)).toEqual([1577923200000]);
    });

    it('keeps the saved selection when every timestamp is invalid', () => {
        validate({ profiles: 'some-id|abc_def' });
        expect(removeAllDatasets).not.toHaveBeenCalled();
        expect(addDataset).not.toHaveBeenCalled();
    });
});
