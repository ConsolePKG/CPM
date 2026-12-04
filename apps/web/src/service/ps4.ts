import axios, { AxiosRequestConfig } from 'axios';
import JSON5 from 'json5';

import { ProgressInfo } from '@/types';
import { isInPS4Browser } from '@/utils';

const instance = axios.create({
  timeout: 10000,
  transformResponse: [
    function transformResponse(data, headers) {
      if (headers?.['content-type'] === 'application/json') {
        return JSON5.parse(data);
      }
    }
  ]
});

instance.interceptors.request.use(value => {
  if (!value.baseURL) {
    throw new Error('The PS4 Url is empty');
  }
  return value;
});

export const changeBaseUrl = (url: string) => {
  if (!url.includes('/api')) {
    url += '/api';
  }
  instance.defaults.baseURL = url;
};

// Remote Pkg Installer on the PS4 handles every connection on its own thread and
// shares per-endpoint state between them, so overlapping requests (e.g. two
// progress polls, or a poll racing an install) can crash it. Send one at a time.
let requestQueue: Promise<unknown> = Promise.resolve();

const enqueue = <T>(fn: () => Promise<T>): Promise<T> => {
  const run = requestQueue.then(fn, fn);
  requestQueue = run.catch(() => undefined);
  return run;
};

const callApi = <T = any>(path: string, data: unknown, config?: AxiosRequestConfig) =>
  enqueue(() =>
    isInPS4Browser ? instance.get<T>(path, { ...config, params: { data } }) : instance.post<T>(path, data, config)
  );

// RPI reads the pkg header from the PC before it answers an install, which can take longer
// than the default timeout. Giving up early would let the next queued request reach RPI
// while it is still busy with this one.
const INSTALL_TIMEOUT = 120000;

export enum InstallType {
  DIRECT = 'direct',
  URL = 'ref_pkg_url'
}

export enum PkgType {
  GAME = 6,
  AC = 7,
  PATCH = 8,
  LICENSE = 9
}

type DirectInstallParams = {
  type: InstallType.DIRECT;
  packages: string[];
};

type UrlInstallParams = {
  type: InstallType.URL;
  url: string;
};

export type InstallParams<T> = T extends InstallType.DIRECT ? DirectInstallParams : UrlInstallParams;

export const checkAppExist = (title_id: string) => {
  return enqueue(() => instance.post('/is_exists', { title_id }));
};

export type InstallParseResponse = {
  status: 'success' | 'fail';
  task_id: number;
  title: string;
  error_code?: string;
};

export const installApi = <T = InstallType>(data: InstallParams<T>) => {
  return callApi<InstallParseResponse>('/install', data, { timeout: INSTALL_TIMEOUT });
};

export const unstallGameApi = (title_id: string) => {
  const data = { title_id };
  return callApi<InstallParseResponse>('/install', data);
};

export const unstallPatchApi = (title_id: string) => {
  const data = { title_id };
  return callApi('/uninstall_patch', data);
};

export const unstallACApi = (content_id: string) => {
  const data = { content_id };
  return callApi('/uninstall_ac', data);
};

export const unstallThemeApi = (content_id: string) => {
  const data = { content_id };
  return callApi('/uninstall_theme', data);
};

export const getTaskIdApi = (content_id: string, sub_type: PkgType) => {
  const data = { content_id, sub_type };
  return callApi('/find_task', data);
};

type StatusResponse = {
  status: 'success' | 'fail';
  error_code?: number;
};

export type TaskProgressResponse = ProgressInfo & StatusResponse;

export const getTaskProgressApi = (task_id: number) => {
  const data = { task_id };
  return callApi<TaskProgressResponse>('/get_task_progress', data);
};

export const startApi = (task_id: number) => {
  const data = { task_id };
  return callApi<StatusResponse>('/start_task', data);
};

export const stopApi = (task_id: number) => {
  const data = { task_id };
  return callApi<StatusResponse>('/stop_task', data);
};

export const pauseApi = (task_id: number) => {
  const data = { task_id };
  return callApi<StatusResponse>('/pause_task', data);
};

export const resumeApi = (task_id: number) => {
  const data = { task_id };
  return callApi<StatusResponse>('/resume_task', data);
};

export const cancelApi = (task_id: number) => {
  const data = { task_id };
  return callApi<StatusResponse>('/unregister_task', data);
};
