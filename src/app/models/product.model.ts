export enum Category {
    INFO = 'INFO',
    VEHICULE = 'VEHICULE'
}

export interface Product {
    id?: number;
    nom: string;
    prix: number;
    categorie: Category;
    reference?: string;
    matricule?: string;
    dateExpiration?: string;
    fechier?: string;
}
