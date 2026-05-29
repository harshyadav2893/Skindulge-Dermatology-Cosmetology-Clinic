/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  tagline: string;
  iconName: string;
  services: ServiceItem[];
}

export interface FeaturedService {
  id: string;
  name: string;
  description: string;
  highlightText: string;
  benefits: string[];
  iconName: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  comment: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface TreatmentHighlight {
  id: string;
  title: string;
  category: string;
  description: string;
  benefits: string[];
  iconName: string;
}
