import { of } from 'rxjs';

import { TimeseriesDiagramPermalink } from './diagram-permalink.service';

describe('TimeseriesDiagramPermalink dataset ids', () => {

    let addDataset: jasmine.Spy;
    let removeAllDatasets: jasmine.Spy;

    function validate(params: object) {
        addDataset = jasmine.createSpy('addDataset');
        removeAllDatasets = jasmine.createSpy('removeAllDatasets');
        const route: any = { queryParams: of(params) };
        const timeseriesSrvc: any = { addDataset, removeAllDatasets, setTimespan: jasmine.createSpy('setTimespan') };
        const definedTimespanSrvc: any = { getInterval: () => undefined };
        new TimeseriesDiagramPermalink(route, timeseriesSrvc, definedTimespanSrvc).validatePeramlink();
    }

    it('applies valid dataset ids', () => {
        validate({ ids: 'some-id!!other-id' });
        expect(removeAllDatasets).toHaveBeenCalledTimes(1);
        expect(addDataset).toHaveBeenCalledTimes(2);
        expect(addDataset.calls.argsFor(0)[0]).toBe('some-id');
        expect(addDataset.calls.argsFor(1)[0]).toBe('other-id');
    });

    it('keeps the saved selection when the ids parameter contains only separators', () => {
        validate({ ids: '!!' });
        expect(removeAllDatasets).not.toHaveBeenCalled();
        expect(addDataset).not.toHaveBeenCalled();
    });

    it('ignores empty entries inside the ids parameter', () => {
        validate({ ids: 'some-id!!!!other-id' });
        expect(removeAllDatasets).toHaveBeenCalledTimes(1);
        expect(addDataset).toHaveBeenCalledTimes(2);
        expect(addDataset.calls.argsFor(0)[0]).toBe('some-id');
        expect(addDataset.calls.argsFor(1)[0]).toBe('other-id');
    });
});
