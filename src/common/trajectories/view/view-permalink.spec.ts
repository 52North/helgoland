import { of } from 'rxjs';

import { TrajectoriesViewPermalink } from './view-permalink';

describe('TrajectoriesViewPermalink', () => {

    let addDataset: jasmine.Spy;
    let removeAllDatasets: jasmine.Spy;

    function validate(id: string) {
        addDataset = jasmine.createSpy('addDataset');
        removeAllDatasets = jasmine.createSpy('removeAllDatasets');
        const trajectories: any = { addDataset, removeAllDatasets };
        const route: any = { queryParamMap: of(new Map([['id', id]])) };
        const color: any = { getColor: () => '#ff0000' };
        new TrajectoriesViewPermalink(trajectories, route, color).validatePeramlink();
    }

    it('applies valid dataset ids', () => {
        validate('some-id|other-id');
        expect(removeAllDatasets).toHaveBeenCalledTimes(1);
        expect(addDataset).toHaveBeenCalledTimes(2);
        expect(addDataset.calls.argsFor(0)[0]).toBe('some-id');
        expect(addDataset.calls.argsFor(1)[0]).toBe('other-id');
    });

    it('keeps the saved selection when the id parameter is empty', () => {
        validate('');
        expect(removeAllDatasets).not.toHaveBeenCalled();
        expect(addDataset).not.toHaveBeenCalled();
    });

    it('keeps the saved selection when the id parameter contains only separators', () => {
        validate('|');
        expect(removeAllDatasets).not.toHaveBeenCalled();
        expect(addDataset).not.toHaveBeenCalled();
    });

    it('ignores empty entries inside the id parameter', () => {
        validate('some-id||other-id');
        expect(removeAllDatasets).toHaveBeenCalledTimes(1);
        expect(addDataset).toHaveBeenCalledTimes(2);
        expect(addDataset.calls.argsFor(0)[0]).toBe('some-id');
        expect(addDataset.calls.argsFor(1)[0]).toBe('other-id');
    });
});
