class Produto{
    var _nome : String as Nome
    var _codigo : String as readonly Codigo
    var _preco : BigDecimal as Preco

    construct(codigo : String, nome : String){
        _nome = nome
        _codigo = codigo

    }

    property get Preco() : BigDecimal {
        return _preco
    }

    property set Preco(valor : BigDecimal){
        if (valor < 0bd){
            throw new IllegalArgumentException("Preço não pode ser negativo")
        }
    _preco = valor
    }

    property get PrecoComDesconto() : BigDecimal{
        return Preco * 0.90bd
    }

}

var variavel = new Produto(123,Miriam)

print(variavel.Codigo)
print(variavel.Nome)

variavel.Preco(100bd)

print(variavel.Preco())
print(variavel.PrecoComDesconto())