import { Timespan } from '@helgoland/core';

import { TimeseriesService } from './timeseries.service';

describe('TimeseriesService', () => {

    const fallback = new Timespan(1577836800000, 1577923200000);

    function createService(loadedTimespan: Timespan): TimeseriesService {
        const localStorage: any = { loadArray: () => null, save: () => true };
        const timeSrvc: any = {
            loadTimespan: () => loadedTimespan,
            initTimespan: () => fallback,
            saveTimespan: () => undefined
        };
        const servicesConnector: any = {};
        const settingsSrvc: any = { getSettings: () => ({}) };
        const color: any = { getColor: () => '#ff0000' };
        return new TimeseriesService(localStorage, timeSrvc, servicesConnector, settingsSrvc, color);
    }

    it('keeps a valid persisted timespan', () => {
        const loaded = new Timespan(1577836800000, 1577923200000);
        expect(createService(loaded).timespan).toBe(loaded);
    });

    it('falls back to the initial timespan when the persisted timespan is corrupted', () => {
        // A NaN timespan is persisted as {"from":null,"to":null} and loaded back as such.
        const corrupted = { from: null, to: null } as unknown as Timespan;
        expect(createService(corrupted).timespan).toBe(fallback);
    });

    it('falls back when only the persisted start is corrupted', () => {
        const corrupted = { from: null, to: 1577923200000 } as unknown as Timespan;
        expect(createService(corrupted).timespan).toBe(fallback);
    });

    it('falls back when only the persisted end is corrupted', () => {
        const corrupted = { from: 1577836800000, to: null } as unknown as Timespan;
        expect(createService(corrupted).timespan).toBe(fallback);
    });

    it('falls back to the initial timespan when the persisted timespan is reversed', () => {
        const reversed = new Timespan(1577923200000, 1577836800000);
        expect(createService(reversed).timespan).toBe(fallback);
    });
});
