import type * as Tar from 'tar';

import {mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {Readable} from 'node:stream';

import {downloadTemplate} from '@helpers/fetch';
import {afterEach, describe, expect, it, vi} from 'vitest';

vi.mock('async-retry', () => ({
  default: async (fn: () => Promise<void>) => fn()
}));

const tarExtract = vi.hoisted(() => vi.fn());

vi.mock('tar', () => ({
  x: tarExtract
}));

describe('downloadTemplate', () => {
  let workspace = '';

  function successfulExtract() {
    tarExtract.mockResolvedValue(undefined);
  }

  afterEach(() => {
    vi.unstubAllGlobals();
    tarExtract.mockReset();
    if (workspace) {
      rmSync(workspace, {force: true, recursive: true});
    }
  });

  it('extracts a successful response', async () => {
    successfulExtract();
    workspace = mkdtempSync(path.join(tmpdir(), 'heroui-fetch-'));
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('template', {status: 200, statusText: 'OK'}))
    );

    await expect(
      downloadTemplate(workspace, 'https://example.com/template.tar.gz')
    ).resolves.toBeUndefined();
    expect(tarExtract).toHaveBeenCalledWith(expect.objectContaining({input: expect.any(Readable)}));
  });

  it('extracts a real tarball with the installed tar', async () => {
    const realTar = await vi.importActual<typeof Tar>('tar');

    tarExtract.mockImplementation(realTar.x);
    workspace = mkdtempSync(path.join(tmpdir(), 'heroui-fetch-'));
    const source = mkdtempSync(path.join(tmpdir(), 'heroui-fetch-src-'));

    try {
      mkdirSync(path.join(source, 'next-app-template-main'));
      writeFileSync(path.join(source, 'next-app-template-main', 'package.json'), '{}');
      const archive = path.join(source, 'template.tar.gz');

      await realTar.c({cwd: source, file: archive, gzip: true}, ['next-app-template-main']);
      const body = readFileSync(archive);

      vi.stubGlobal(
        'fetch',
        vi.fn(async () => new Response(body, {status: 200, statusText: 'OK'}))
      );

      await downloadTemplate(workspace, 'https://example.com/template.tar.gz');

      expect(
        readFileSync(path.join(workspace, 'next-app-template-main', 'package.json'), 'utf8')
      ).toBe('{}');
    } finally {
      rmSync(source, {force: true, recursive: true});
    }
  });

  it('throws when the response is not ok', async () => {
    successfulExtract();
    workspace = mkdtempSync(path.join(tmpdir(), 'heroui-fetch-'));
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('nope', {status: 404, statusText: 'Not Found'}))
    );

    await expect(downloadTemplate(workspace, 'https://example.com/missing.tar.gz')).rejects.toThrow(
      '404'
    );
  });

  it('removes a partial extract when extraction fails', async () => {
    workspace = mkdtempSync(path.join(tmpdir(), 'heroui-fetch-'));
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('template', {status: 200, statusText: 'OK'}))
    );
    tarExtract.mockImplementation((options: {cwd: string}) => {
      writeFileSync(path.join(options.cwd, 'partial'), 'x');
      throw new Error('truncated');
    });

    await expect(downloadTemplate(workspace, 'https://example.com/broken.tar.gz')).rejects.toThrow(
      'truncated'
    );
    expect(readdirSync(workspace)).toEqual([]);
  });

  it('does not replace a directory that is already in the project', async () => {
    workspace = mkdtempSync(path.join(tmpdir(), 'heroui-fetch-'));
    const existing = path.join(workspace, 'next-app-template-main');

    mkdirSync(existing);
    writeFileSync(path.join(existing, 'keep.txt'), 'mine');
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('template', {status: 200, statusText: 'OK'}))
    );
    tarExtract.mockImplementation(async (options: {cwd: string}) => {
      mkdirSync(path.join(options.cwd, 'next-app-template-main'));
    });

    await expect(
      downloadTemplate(workspace, 'https://example.com/template.tar.gz')
    ).rejects.toThrow('already exists');
    expect(readFileSync(path.join(existing, 'keep.txt'), 'utf8')).toBe('mine');
  });

  it('throws when the response has no body', async () => {
    successfulExtract();
    workspace = mkdtempSync(path.join(tmpdir(), 'heroui-fetch-'));
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        body: null,
        ok: true,
        status: 200,
        statusText: 'OK'
      }))
    );

    await expect(downloadTemplate(workspace, 'https://example.com/empty.tar.gz')).rejects.toThrow(
      'Failed to download'
    );
  });
});
