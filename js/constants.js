export const DATA_URL = "trees.json";
export const DEFAULT_CENTER = [45.52, -122.67];
export const DEFAULT_ZOOM = 12;

export const LEFT_CATEGORICAL_FIELDS = ["Condition", "Native", "Size"];

export const RIGHT_CATEGORICAL_FIELDS = ["Common_name"];

export const CATEGORICAL_FIELDS = [
  ...LEFT_CATEGORICAL_FIELDS,
  ...RIGHT_CATEGORICAL_FIELDS,
];

export const NUMERIC_FIELDS = [
  "DBH",
  "TreeHeight",
  "CrownWidthNS",
  "CrownWidthEW",
  "CrownBaseHeight",
  "Structural_Value",
  "Carbon_Storage_lb",
  "Carbon_Storage_value",
  "Carbon_Sequestration_lb",
  "Carbon_Sequestration_value",
  "Stormwater_ft",
  "Stormwater_value",
  "Pollution_Removal_value",
  "Pollution_Removal_oz",
  "Total_Annual_Benefits",
];
