import { add,multiply,subtract } from ".";

import {expect,expectTypeOf,test} from 'bun:test'

test('add two number together',()=>{
    expect(add(3,4)).toBe(7)
    expect(add(10,10)).toBe(20);


})

test('subtract two numbers', () => { 
    expect(subtract(10,3)).toBe(7)
    expect(subtract(0,0)).toBe(0)
 })

 
test('Multiply two numbers', () => { 
    expect(multiply(10,3)).toBe(30)
    expect(multiply(0,0)).toBe(0)
 })