import { Timespan } from '@helgoland/core';
import { of } from 'rxjs';

import { TimeseriesDiagramPermalink } from './diagram-permalink.service';

describe('TimeseriesDiagramPermalink', () => {

    let setTimespan: jasmine.Spy;
    let addDataset: jasmine.Spy;
    let removeAllDatasets: jasmine.Spy;

    function validate(params: object) {
        setTimespan = jasmine.createSpy('setTimespan');
        addDataset = jasmine.createSpy('addDataset');
        removeAllDatasets = jasmine.createSpy('removeAllDatasets');
        const route: any = { queryParams: of(params) };
        const timeseriesSrvc: any = { setTimespan, addDataset, removeAllDatasets };
        const definedTimespanSrvc: any = { getInterval: () => undefined };
        new TimeseriesDiagramPermalink(route, timeseriesSrvc, definedTimespanSrvc).validatePeramlink();
    }

    it('applies a valid time parameter', () => {
        validate({ time: '1577836800000|1577923200000' });
        expect(setTimespan).toHaveBeenCalledTimes(1);
        const timespan = setTimespan.calls.mostRecent().args[0] as Timespan;
        expect(timespan.from).toBe(1577836800000);
        expect(timespan.to).toBe(1577923200000);
    });

    it('ignores a non-numeric time parameter instead of persisting a NaN timespan', () => {
        validate({ time: 'abc|def' });
        expect(setTimespan).not.toHaveBeenCalled();
    });

    it('ignores a partially numeric time parameter', () => {
        validate({ time: '1577836800000abc|1577923200000' });
        expect(setTimespan).not.toHaveBeenCalled();
    });

    it('ignores a reversed time parameter', () => {
        validate({ time: '1577923200000|1577836800000' });
        expect(setTimespan).not.toHaveBeenCalled();
    });

    it('ignores an empty time parameter value', () => {
        validate({ time: '|' });
        expect(setTimespan).not.toHaveBeenCalled();
    });

    it('ignores a missing start instead of treating it as zero', () => {
        validate({ time: '|1577923200000' });
        expect(setTimespan).not.toHaveBeenCalled();
    });

    it('ignores a missing end instead of treating it as zero', () => {
        validate({ time: '1577836800000|' });
        expect(setTimespan).not.toHaveBeenCalled();
    });

    it('applies a literal zero start', () => {
        validate({ time: '0|1577923200000' });
        expect(setTimespan).toHaveBeenCalledTimes(1);
        const timespan = setTimespan.calls.mostRecent().args[0] as Timespan;
        expect(timespan.from).toBe(0);
        expect(timespan.to).toBe(1577923200000);
    });
});
