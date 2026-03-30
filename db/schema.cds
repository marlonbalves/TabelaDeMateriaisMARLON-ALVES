namespace app.materiais;

entity Material {
    key ID     : Integer;
    key NumMat : Integer;
        Nome   : String(50) not null;
        Descr  : String(255);
}
