import React from 'react';

export interface ParsedItem {
  sku: string;
  qty: number;
  unit: string;
  description: string;
  confidence: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ElementType;
}