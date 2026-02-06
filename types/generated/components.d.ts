import type { Schema, Struct } from '@strapi/strapi';

export interface FooterFooter extends Struct.ComponentSchema {
  collectionName: 'components_footer_footers';
  info: {
    displayName: 'footer';
  };
  attributes: {
    address: Schema.Attribute.String;
    contacts: Schema.Attribute.String;
    docs: Schema.Attribute.Text;
    fullname: Schema.Attribute.Text;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    rigths: Schema.Attribute.String;
    title: Schema.Attribute.String;
    worktime: Schema.Attribute.Blocks;
  };
}

export interface HeaderHeader extends Struct.ComponentSchema {
  collectionName: 'components_header_headers';
  info: {
    displayName: 'Header';
  };
  attributes: {
    Link: Schema.Attribute.String;
  };
}

export interface HeroBtns extends Struct.ComponentSchema {
  collectionName: 'components_hero_btns';
  info: {
    displayName: 'btns';
  };
  attributes: {
    btnIcon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    btnLink: Schema.Attribute.String;
    btnText: Schema.Attribute.String;
  };
}

export interface HeroHero extends Struct.ComponentSchema {
  collectionName: 'components_hero_heroes';
  info: {
    displayName: 'Hero';
  };
  attributes: {
    btns: Schema.Attribute.Component<'hero.btns', false>;
    btns2: Schema.Attribute.Component<'hero.btns', false>;
    info: Schema.Attribute.Component<'hero.info', true>;
    mainImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    subtitle: Schema.Attribute.String;
    Title: Schema.Attribute.String;
  };
}

export interface HeroInfo extends Struct.ComponentSchema {
  collectionName: 'components_hero_infos';
  info: {
    displayName: 'info';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
  };
}

export interface ReviewsCard extends Struct.ComponentSchema {
  collectionName: 'components_reviews_cards';
  info: {
    displayName: 'card';
  };
  attributes: {
    description: Schema.Attribute.String;
    name: Schema.Attribute.String;
  };
}

export interface ReviewsReviews extends Struct.ComponentSchema {
  collectionName: 'components_reviews_reviews';
  info: {
    displayName: 'reviews';
  };
  attributes: {
    card: Schema.Attribute.Component<'reviews.card', true>;
    title: Schema.Attribute.String;
  };
}

export interface ServicesCard extends Struct.ComponentSchema {
  collectionName: 'components_services_cards';
  info: {
    displayName: 'card';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    price: Schema.Attribute.String;
    priceIcon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    subtitle: Schema.Attribute.String;
    termin: Schema.Attribute.String;
    terminIcon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    title: Schema.Attribute.String;
  };
}

export interface ServicesServices extends Struct.ComponentSchema {
  collectionName: 'components_services_services';
  info: {
    displayName: 'Services';
  };
  attributes: {
    card: Schema.Attribute.Component<'services.card', true>;
    title: Schema.Attribute.String;
  };
}

export interface WhyChoseUsWhyChoseUs extends Struct.ComponentSchema {
  collectionName: 'components_why_chose_us_why_choseuses';
  info: {
    displayName: 'WhyChoseUs';
  };
  attributes: {
    card: Schema.Attribute.Component<'workflow.card', true>;
    title: Schema.Attribute.String;
  };
}

export interface WorkflowCard extends Struct.ComponentSchema {
  collectionName: 'components_workflow_cards';
  info: {
    displayName: 'card';
  };
  attributes: {
    cardSubtitle: Schema.Attribute.String;
    cardTitle: Schema.Attribute.String;
    img: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface WorkflowWorkflow extends Struct.ComponentSchema {
  collectionName: 'components_workflow_workflows';
  info: {
    displayName: 'workflow';
  };
  attributes: {
    card: Schema.Attribute.Component<'workflow.card', true>;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'footer.footer': FooterFooter;
      'header.header': HeaderHeader;
      'hero.btns': HeroBtns;
      'hero.hero': HeroHero;
      'hero.info': HeroInfo;
      'reviews.card': ReviewsCard;
      'reviews.reviews': ReviewsReviews;
      'services.card': ServicesCard;
      'services.services': ServicesServices;
      'why-chose-us.why-chose-us': WhyChoseUsWhyChoseUs;
      'workflow.card': WorkflowCard;
      'workflow.workflow': WorkflowWorkflow;
    }
  }
}
