import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  getErrorCode,
  getErrorMessage,
  hasErrorCode,
  hasErrorMessage,
  isError,
} from '../src/utils/error.util';

describe('error.util', () => {
  it('recognises Error instances and reads their message', () => {
    const err = new Error('boom');
    assert.equal(isError(err), true);
    assert.equal(getErrorMessage(err), 'boom');
  });

  it('reads a string message from a plain object', () => {
    assert.equal(hasErrorMessage({ message: 'plain' }), true);
    assert.equal(getErrorMessage({ message: 'plain' }), 'plain');
  });

  it('ignores non-string message values instead of returning them', () => {
    assert.equal(hasErrorMessage({ message: 42 }), false);
    assert.equal(getErrorMessage({ message: 42 }), 'An unknown error occurred');
    assert.equal(getErrorMessage({ message: null }), 'An unknown error occurred');
  });

  it('passes string errors through and falls back for anything else', () => {
    assert.equal(getErrorMessage('oops'), 'oops');
    assert.equal(getErrorMessage(undefined), 'An unknown error occurred');
    assert.equal(getErrorMessage(null), 'An unknown error occurred');
  });

  it('reads only string error codes', () => {
    assert.equal(hasErrorCode({ code: 'P2002' }), true);
    assert.equal(getErrorCode({ code: 'P2002' }), 'P2002');
    assert.equal(hasErrorCode({ code: 2002 }), false);
    assert.equal(getErrorCode({ code: 2002 }), undefined);
    assert.equal(getErrorCode(new Error('no code')), undefined);
  });
});
