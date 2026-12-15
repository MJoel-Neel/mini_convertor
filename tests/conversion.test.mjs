import test from 'node:test';
import assert from 'node:assert/strict';
import { convert, formatResult, parseFormattedNumber, unitData } from '../src/lib/convertionBase.ts';

test('la table de référence contient les 14 catégories', () => {
  assert.equal(unitData.length, 14);
});

test('convertit les longueurs dans les deux sens', () => {
  assert.equal(convert(1, 'length', 'kilometer', 'meter'), 1000);
  assert.equal(convert(100, 'length', 'centimeter', 'meter'), 1);
});

test('accepte les valeurs négatives dans les dimensions compatibles', () => {
  assert.equal(convert(-10, 'length', 'celsius', 'meter'), null);
  assert.equal(convert(-10, 'length', 'meter', 'centimeter'), -1000);
});

test('convertit les températures et refuse les valeurs sous le zéro absolu', () => {
  assert.equal(convert(0, 'temperature', 'celsius', 'kelvin'), 273.15);
  assert.equal(convert(32, 'temperature', 'fahrenheit', 'celsius'), 0);
  assert.equal(convert(-274, 'temperature', 'celsius', 'kelvin'), null);
  assert.equal(convert(-1, 'temperature', 'kelvin', 'celsius'), null);
});

test('convertit les consommations de carburant', () => {
  assert.ok(Math.abs(convert(10, 'fuel', 'L/100km', 'km/L') - 10) < 1e-12);
  assert.ok(Math.abs(convert(10, 'fuel', 'km/L', 'L/100km') - 10) < 1e-12);
  assert.ok(Math.abs(convert(10, 'fuel', 'L/100km', 'mpg-US') - 23.5214583) < 1e-6);
  assert.equal(convert(0, 'fuel', 'L/100km', 'km/L'), null);
  assert.equal(convert(0, 'fuel', 'km/L', 'km/L'), 0);
});

test('refuse les unités inconnues et les valeurs non finies', () => {
  assert.equal(convert(1, 'length', 'meter', 'unknown'), null);
  assert.equal(convert(Number.NaN, 'length', 'meter', 'kilometer'), null);
  assert.equal(convert(Number.POSITIVE_INFINITY, 'mass', 'gram', 'kilogram'), null);
});

test('analyse correctement les nombres français, négatifs et scientifiques', () => {
  assert.equal(parseFormattedNumber('1 234,56'), 1234.56);
  assert.equal(parseFormattedNumber('-12,5'), -12.5);
  assert.equal(parseFormattedNumber('1.2e3'), 1200);
  assert.equal(parseFormattedNumber('12abc'), null);
  assert.equal(parseFormattedNumber(''), null);
});

test('formate les résultats avec les conventions françaises', () => {
  assert.equal(formatResult(1234.5), '1\u202f234,5');
  assert.equal(formatResult(null), '');
  assert.equal(formatResult(Number.NaN), '');
});


test('vérifie plusieurs catégories et facteurs de référence', () => {
  assert.ok(Math.abs(convert(180, 'angle', 'degree', 'radian') - Math.PI) < 1e-12);
  assert.equal(convert(1, 'data-transfer', 'mbps', 'kbps'), 1000);
  assert.equal(convert(60, 'frequency', 'rpm', 'hertz'), 1);
  assert.equal(convert(1, 'mass', 'kilogram', 'gram'), 1000);
  assert.equal(convert(1, 'pressure', 'bar', 'pascal'), 100000);
  assert.equal(convert(1, 'data-size', 'kibibyte', 'byte'), 1024);
  assert.equal(convert(1, 'time', 'hour', 'minute'), 60);
  assert.ok(Math.abs(convert(36, 'speed', 'km/h', 'm/s') - 10) < 1e-12);
  assert.equal(convert(1, 'volume', 'liter', 'milliliter'), 1000);
  assert.equal(convert(1, 'energy', 'kilowatt-hour', 'joule'), 3600000);
  assert.equal(convert(1, 'length', 'toString', 'meter'), null);
  assert.equal(convert(1, 'fuel', 'toString', 'L/100km'), null);
});
