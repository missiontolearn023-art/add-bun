import { add } from ".";

import {expect,test} from 'bun:test'

test('add two number together',()=>{
    expect(add(3,4)).toBe(7)
    expect(add(10,10)).toBe(20);


})