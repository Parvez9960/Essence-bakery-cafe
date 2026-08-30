/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  badge?: string;
  isSignature?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  iconName: string;
  items: MenuItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  category: string;
  title: string;
  subtitle: string;
}

export interface SignatureProduct {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  details: { label: string; value: string }[];
  price: string;
  imageUrl: string;
  tag: string;
}
