import { asset } from '../utils/asset';

const photo = (file, orientation = 'portrait') => ({
  src: asset(`/images/memories/${file}`),
  orientation,
});

const photos = [
  photo('0348E651-CAFB-4346-8955-6C301AA5D31E_1_105_c.jpeg'),
  photo('085D791A-95CF-42D1-817F-E64E30C9202A_1_105_c.jpeg'),
  photo('33A681DB-CDAB-4745-846C-431C9DC67279_1_105_c.jpeg'),
  photo('4D3A4446-1570-4FA8-9948-8F621A20ED5E_1_105_c.jpeg'),
  photo('36812F4F-4EA4-48BF-8924-5EDF54B06BF4_1_105_c.jpeg'),
  photo('61BC62B2-19C7-4974-93B2-8BB2AB02CE47_1_105_c.jpeg'),
  photo('77B8E47F-525F-4C12-88D7-1810B6FAB5C6_1_105_c.jpeg'),
  photo('7A64E904-BD43-4BAC-805B-A986B78FB987_1_105_c.jpeg'),
  photo(
    'E876153C-243C-476A-8262-04C6B584F5EC_1_105_c.jpeg',
    'landscape'
  ),
  photo('D0C361CC-7166-4FED-AED0-0EFAAE25A964_1_105_c.jpeg'),
  photo('D6C3D617-E208-4B75-9567-E4DEAE7F9237_1_105_c.jpeg'),
  photo('E5BF0FB2-9C2D-4C30-B036-1786BB7D3E78_1_105_c.jpeg'),
  photo('E9040BB4-13CB-441C-988F-5A62306736A0_1_105_c.jpeg'),
];

const rotate = (items, offset) => [
  ...items.slice(offset),
  ...items.slice(0, offset),
];

export const closingMarqueeRows = [
  rotate(photos, 0),
  rotate(photos, 4),
  rotate(photos, 8),
];

export default closingMarqueeRows;
