import { of } from 'rxjs';

import { ProfilesDiagramPermalink } from './diagram-permalink.service';

describe('ProfilesDiagramPermalink', () => {

    let addDataset: jasmine.Spy;
    let removeAllDatasets: jasmine.Spy;

    function validate(profiles: string) {
        addDataset = jasmine.createSpy('addDataset');
        removeAllDatasets = jasmine.createSpy('removeAllDatasets');
        const profilesSrvc: any = { addDataset, removeAllDatasets };
        const route: any = { queryParams: of({ profiles }) };
        const color: any = { getColor: () => '#ff0000' };
        new ProfilesDiagramPermalink(profilesSrvc, route, color).validatePeramlink();
    }

    it('applies valid profile entries with their timestamps', () => {
        validate('some-id|1000_2000!!other-id|3000');
        expect(removeAllDatasets).toHaveBeenCalledTimes(1);
        expect(addDataset).toHaveBeenCalledTimes(2);
        expect(addDataset.calls.argsFor(0)[0]).toBe('some-id');
        expect(addDataset.calls.argsFor(0)[1].map((o: any) => o.timestamp)).toEqual([1000, 2000]);
        expect(addDataset.calls.argsFor(1)[0]).toBe('other-id');
    });

    it('keeps the saved selection when no entry is usable', () => {
        validate('!!');
        expect(removeAllDatasets).not.toHaveBeenCalled();
        expect(addDataset).not.toHaveBeenCalled();
    });

    it('keeps the saved selection when entries have no timestamps', () => {
        validate('some-id');
        expect(removeAllDatasets).not.toHaveBeenCalled();
        expect(addDataset).not.toHaveBeenCalled();
    });

    it('keeps the saved selection when timestamps are not numbers', () => {
        validate('some-id|abc');
        expect(removeAllDatasets).not.toHaveBeenCalled();
        expect(addDataset).not.toHaveBeenCalled();
    });

    it('ignores empty ids and non-numeric timestamps inside the parameter', () => {
        validate('|1000!!some-id|abc_2000');
        expect(removeAllDatasets).toHaveBeenCalledTimes(1);
        expect(addDataset).toHaveBeenCalledTimes(1);
        expect(addDataset.calls.argsFor(0)[0]).toBe('some-id');
        expect(addDataset.calls.argsFor(0)[1].map((o: any) => o.timestamp)).toEqual([2000]);
    });
});
