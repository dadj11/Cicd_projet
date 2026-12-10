import assert, { strictEqual } from 'node:assert';
import test from 'node:assert';
test('Check / return cI application  ',async()=>{
    const response = await fetch('http://127.0.0.1:3000/')
    assert.strictEqual(response.status,200)
})


