import { LocalStorage, Time, Timespan } from '@helgoland/core';

import { loadPersistedArray, loadPersistedIds } from './persisted-dataset-state';
import { ProfilesCombiService } from './profiles/combi-view/combi-view.service';
import { ProfilesService } from './profiles/services/profiles.service';
import { TimeseriesService } from './timeseries/services/timeseries.service';
import { TrajectoriesService } from './trajectories/services/trajectories.service';

describe('persisted dataset state', () => {

    const storage = new LocalStorage();
    const keys = [
        'timeseriesIds', 'timeseriesOptions', 'timeseriesTime',
        'profilesIds', 'profilesOptions',
        'combiProfilesIds', 'combiProfilesOptions',
        'trajectory-ids', 'trajectory-options'
    ];

    const colorStub: any = { getColor: () => '#FF0000' };

    function createTimeseriesService(): TimeseriesService {
        const timeStub: any = {
            loadTimespan: (param: string) => new Time(storage).loadTimespan(param),
            initTimespan: () => new Timespan(1000, 2000)
        };
        const settingsStub: any = { getSettings: () => ({}) };
        return new TimeseriesService(storage, timeStub, {} as any, settingsStub, colorStub);
    }

    afterEach(() => keys.forEach(key => localStorage.removeItem(key)));

    it('returns an empty array for malformed JSON instead of throwing', () => {
        localStorage.setItem('timeseriesIds', '{broken');
        expect(loadPersistedArray(storage, 'timeseriesIds')).toEqual([]);
        expect(loadPersistedIds(storage, 'timeseriesIds')).toEqual([]);
    });

    it('returns an empty array when the stored value is not an array', () => {
        localStorage.setItem('timeseriesIds', '{"id":"a"}');
        expect(loadPersistedArray(storage, 'timeseriesIds')).toEqual([]);
    });

    it('drops non-string and empty persisted ids but keeps valid ones', () => {
        localStorage.setItem('timeseriesIds', '["a", "", 42, null, "b"]');
        expect(loadPersistedIds(storage, 'timeseriesIds')).toEqual(['a', 'b']);
    });

    it('creates the timeseries service with corrupted persisted state', () => {
        localStorage.setItem('timeseriesIds', '{broken');
        localStorage.setItem('timeseriesOptions', 'not-json');
        localStorage.setItem('timeseriesTime', '{broken');
        const service = createTimeseriesService();
        expect(service.datasetIds).toEqual([]);
        expect(service.datasetOptions.size).toBe(0);
        expect(service.timespan.from).toBe(1000);
        expect(service.timespan.to).toBe(2000);
    });

    it('creates the timeseries service with wrong-shaped persisted options', () => {
        localStorage.setItem('timeseriesOptions', '{"a":1}');
        localStorage.setItem('timeseriesTime', '{"from":"x","to":"y"}');
        const service = createTimeseriesService();
        expect(service.datasetOptions.size).toBe(0);
        expect(service.timespan.from).toBe(1000);
    });

    it('still loads a valid persisted timeseries selection', () => {
        localStorage.setItem('timeseriesIds', '["id1"]');
        localStorage.setItem('timeseriesOptions', '[{"internalId":"id1","color":"#00FF00"}]');
        localStorage.setItem('timeseriesTime', '{"from":3000,"to":4000}');
        const service = createTimeseriesService();
        expect(service.datasetIds).toEqual(['id1']);
        expect(service.datasetOptions.get('id1').color).toBe('#00FF00');
        expect(service.timespan.from).toBe(3000);
        expect(service.timespan.to).toBe(4000);
    });

    it('creates the profiles service with corrupted and empty persisted options', () => {
        localStorage.setItem('profilesIds', '[unclosed');
        localStorage.setItem('profilesOptions', '[[]]');
        const service = new ProfilesService(storage, colorStub);
        expect(service.datasetIds).toEqual([]);
        expect(service.datasetOptions.size).toBe(0);
    });

    it('creates the profiles combi service with corrupted persisted state', () => {
        localStorage.setItem('combiProfilesIds', 'not-json');
        localStorage.setItem('combiProfilesOptions', '[null]');
        const service = new ProfilesCombiService(storage);
        expect(service.datasetIds).toEqual([]);
        expect(service.datasetOptions.size).toBe(0);
    });

    it('creates the trajectories service with corrupted persisted state', () => {
        localStorage.setItem('trajectory-ids', '{broken');
        localStorage.setItem('trajectory-options', '[null, {"color":"#000000"}]');
        const service = new TrajectoriesService(storage, colorStub);
        expect(service.datasetIds).toEqual([]);
        expect(service.datasetOptions.size).toBe(0);
    });

    it('still loads valid persisted profiles options', () => {
        localStorage.setItem('profilesIds', '["id1"]');
        localStorage.setItem('profilesOptions', '[[{"internalId":"id1","color":"#00FF00","timestamp":5}]]');
        const service = new ProfilesService(storage, colorStub);
        expect(service.datasetIds).toEqual(['id1']);
        expect(service.datasetOptions.get('id1')[0].timestamp).toBe(5);
    });
});
