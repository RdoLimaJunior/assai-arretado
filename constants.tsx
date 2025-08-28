import React from 'react';
import type { Topping, Mission, Badge, Prize } from './types';
import { 
    BananaIcon, StrawberryIcon, KiwiIcon, GranolaIcon, MilkPowderIcon, 
    CondensedMilkIcon, ChocolateChipsIcon, PeanutIcon, MangoIcon, PineappleIcon,
    GrapeIcon, DoceDeLeiteIcon, BrigadeiroIcon, MMsIcon, CoconutIcon, CashewNutIcon
} from './components/icons/IngredientIcons';
import { ExplorerBadge, SocialBadge, CreatorBadge, RegularBadge, WelcomeBadge, LoyaltyBadge } from './components/icons/BadgeIcons';

export const TOPPINGS: Topping[] = [
  // Frutas
  { id: 'banana', name: 'Banana', icon: <BananaIcon />, category: 'Fruta' },
  { id: 'morango', name: 'Morango', icon: <StrawberryIcon />, category: 'Fruta' },
  { id: 'kiwi', name: 'Kiwi', icon: <KiwiIcon />, category: 'Fruta' },
  { id: 'manga', name: 'Manga', icon: <MangoIcon />, category: 'Fruta' },
  { id: 'abacaxi', name: 'Abacaxi', icon: <PineappleIcon />, category: 'Fruta' },
  { id: 'uva', name: 'Uva', icon: <GrapeIcon />, category: 'Fruta' },
  // Doces
  { id: 'leite_condensado', name: 'Leite Condensado', icon: <CondensedMilkIcon />, category: 'Doce' },
  { id: 'gotas_chocolate', name: 'Gotas de Chocolate', icon: <ChocolateChipsIcon />, category: 'Doce' },
  { id: 'doce_de_leite', name: 'Doce de Leite', icon: <DoceDeLeiteIcon />, category: 'Doce' },
  { id: 'brigadeiro', name: 'Brigadeiro', icon: <BrigadeiroIcon />, category: 'Doce' },
  { id: 'mms', name: 'M&Ms', icon: <MMsIcon />, category: 'Doce' },
  // Extras
  { id: 'granola', name: 'Granola', icon: <GranolaIcon />, category: 'Extra' },
  { id: 'leite_po', name: 'Leite em Pó', icon: <MilkPowderIcon />, category: 'Extra' },
  { id: 'amendoim', name: 'Amendoim', icon: <PeanutIcon />, category: 'Extra' },
  { id: 'coco_ralado', name: 'Coco Ralado', icon: <CoconutIcon />, category: 'Extra' },
  { id: 'castanha_caju', name: 'Castanha de Caju', icon: <CashewNutIcon />, category: 'Extra' },
];

export const MISSIONS: Mission[] = [
    {
    id: 'missao_checkin',
    title: 'Visita Arretada',
    description: 'Faça o check-in na nossa loja em Redenção para provar que você é um visitante de primeira!',
    points: 25,
    badgeId: 'badge_visitante',
  },
  {
    id: 'missao_explorador',
    title: 'Explorador do Cangaço',
    description: 'Escaneie o QR Code no nosso painel pra descobrir um segredo do nosso açaí. É rapidinho, visse?',
    points: 50,
    badgeId: 'badge_explorador',
  },
  {
    id: 'missao_social',
    title: 'Chama a Galera',
    description: 'Traga um parceiro pro Assai Arretado e escaneiem o QR Code no caixa. Amizade que vale ponto!',
    points: 100,
    badgeId: 'badge_social',
  },
  {
    id: 'missao_criador',
    title: 'Mestre Cuca do Sertão',
    description: 'Crie um açaí no capricho, batize com a ajuda da IA e peça essa belezura na loja.',
    points: 75,
    badgeId: 'badge_criador',
  },
    {
    id: 'missao_fidelidade',
    title: 'Freguês de Carteirinha',
    description: 'Bateu ponto 5 vez no mês? Escaneie o QR do recibo e mostre que você é da casa.',
    points: 150,
    badgeId: 'badge_fidelidade',
  },
  {
    id: 'missao_frequencia_semanal',
    title: 'Fiel como um Cangaçeiro',
    description: 'Faça check-in 3 vezes na mesma semana e mostre que sua lealdade é arretada!',
    points: 100,
    badgeId: 'badge_fiel',
  },
];

export const BADGES: Badge[] = [
    {
    id: 'badge_visitante',
    name: 'Visitante Arretado',
    description: 'Concedido por fazer o check-in na nossa loja pela primeira vez.',
    icon: <WelcomeBadge />,
  },
  {
    id: 'badge_explorador',
    name: 'Explorador Arretado',
    description: 'Concedido por desbravar os segredos e sabores do nosso açaí.',
    icon: <ExplorerBadge />,
  },
  {
    id: 'badge_social',
    name: 'Parceiro Arretado',
    description: 'Concedido por compartilhar a alegria do açaí com os amigos.',
    icon: <SocialBadge />,
  },
  {
    id: 'badge_criador',
    name: 'Criador Arretado',
    description: 'Concedido por criar uma combinação de açaí única e cheia de personalidade.',
    icon: <CreatorBadge />,
  },
  {
    id: 'badge_fidelidade',
    name: 'Freguês Arretado',
    description: 'Concedido aos nossos clientes mais leais e apaixonados por açaí.',
    icon: <RegularBadge />,
  },
  {
    id: 'badge_fiel',
    name: 'Fiel Arretado',
    description: 'Concedido por visitar a loja 3 vezes na mesma semana. Esse é da casa!',
    icon: <LoyaltyBadge />,
  },
];

export const PRIZES: Prize[] = [
    { text: '10% OFF', color: '#FFC700', id: 'DISCOUNT_10' },
    { text: 'Tente de Novo', color: '#F0F0F0' },
    { text: 'Topping Grátis', color: '#8E44AD', id: 'FREE_TOPPING' },
    { text: '50 Pontos', color: '#3498DB', id: 'POINTS_50' },
    { text: 'Tente de Novo', color: '#F0F0F0' },
    { text: 'Bebida Grátis', color: '#E74C3C' },
    { text: 'Tente de Novo', color: '#F0F0F0' },
    { text: '10% OFF', color: '#FFC700', id: 'DISCOUNT_10' },
];