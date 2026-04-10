import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert
} from 'react-native';
import { Formik } from 'formik';
import InputWithLabel from './src/components/InputWithLabel';

const formatarData = (text) => {
  let cleaned = text.replace(/\D/g, '');

  cleaned = cleaned.slice(0, 8);

  if (cleaned.length >= 5) {
    return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}/${cleaned.slice(4)}`;
  } else if (cleaned.length >= 3) {
    return `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
  }

  return cleaned;
};

export default function App() {
  const [pets, setPets] = useState([]);


  return (
    <Formik
      initialValues={{
        email: '',
        senha: '',
        confirmarSenha: '',
        nomePet: '',
        dataNascimento: '',
        raca: '',
        brinquedo: '',
      }}


      validate={(values) => {
        const errors = {};


        if (!values.email) {
          errors.email = 'E-mail é obrigatório';
        } else if (!values.email.includes('@')) {
          errors.email = 'E-mail inválido';
        }


        if (!values.senha) {
          errors.senha = 'Senha obrigatória';
        } else if (values.senha.length < 6) {
          errors.senha = 'Mínimo 6 caracteres';
        }


        if (!values.confirmarSenha) {
          errors.confirmarSenha = 'Confirme a senha';
        } else if (values.confirmarSenha !== values.senha) {
          errors.confirmarSenha = 'Senhas não coincidem';
        }


        if (!values.nomePet) {
          errors.nomePet = 'Nome do pet é obrigatório';
        }


        if (!values.dataNascimento) {
          errors.dataNascimento = 'Informe a data de nascimento';
        }


        if (!values.raca) {
          errors.raca = 'Raça obrigatória';
        }


        if (!values.brinquedo) {
          errors.brinquedo = 'Informe o brinquedo';
        }

        if (pets.some(p => p.nomePet === values.nomePet)) {
          errors.nomePet = 'Pet já cadastrado';
        }


        return errors;
      }}


      onSubmit={(values, { resetForm }) => {
        setPets((prev) => [...prev, values]);


        console.log(values);
        Alert.alert('🐶 Sucesso!', 'Pet cadastrado!');


        resetForm();
      }}
    >
      {({ handleChange, handleSubmit, values, errors, touched, handleBlur, setFieldValue }) => (
        <ScrollView contentContainerStyle={styles.container}>


          {/* Header */}
          <Text style={styles.title}>Woofstagram 🐾</Text>
          <Text style={styles.subtitle}>Cadastre seu pet</Text>


          {/* Formulário */}
          <View style={styles.card}>


            <InputWithLabel
              label="E-mail"
              placeholder="Digite seu e-mail"
              value={values.email}
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              error={touched.email && errors.email}
            />


            <InputWithLabel
              label="Senha"
              placeholder="Digite sua senha"
              value={values.senha}
              onChangeText={handleChange('senha')}
              onBlur={handleBlur('senha')}
              secureTextEntry
              error={touched.senha && errors.senha}
            />


            <InputWithLabel
              label="Confirmar Senha"
              placeholder="Confirme sua senha"
              value={values.confirmarSenha}
              onChangeText={handleChange('confirmarSenha')}
              onBlur={handleBlur('confirmarSenha')}
              secureTextEntry
              error={touched.confirmarSenha && errors.confirmarSenha}
            />


            <InputWithLabel
              label="Nome do Pet"
              placeholder="Nome do seu pet"
              value={values.nomePet}
              onChangeText={handleChange('nomePet')}
              onBlur={handleBlur('nomePet')}
              error={touched.nomePet && errors.nomePet}
            />


            <InputWithLabel
              label="Data de Nascimento"
              placeholder="Ex: 01/01/2020"
              value={values.dataNascimento}
              onChangeText={(text) =>
                setFieldValue('dataNascimento', formatarData(text))
              }
              onBlur={handleBlur('dataNascimento')}
              error={touched.dataNascimento && errors.dataNascimento}
            />


            <InputWithLabel
              label="Raça"
              placeholder="Raça do pet"
              value={values.raca}
              onChangeText={handleChange('raca')}
              onBlur={handleBlur('raca')}
              error={touched.raca && errors.raca}
            />


            <InputWithLabel
              label="Brinquedo Favorito"
              placeholder="Brinquedo favorito"
              value={values.brinquedo}
              onChangeText={handleChange('brinquedo')}
              onBlur={handleBlur('brinquedo')}
              error={touched.brinquedo && errors.brinquedo}
            />


            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Cadastrar Pet</Text>
            </TouchableOpacity>


          </View>


          {/* Lista de pets */}
          <Text style={styles.listTitle}>Pets cadastrados 🐕</Text>


          {pets.map((pet, index) => (
            <View key={index} style={styles.petCard}>
              <Text style={styles.petName}>{pet.nomePet}</Text>
              <Text>🐶 Raça: {pet.raca}</Text>
              <Text>🧸 Brinquedo: {pet.brinquedo}</Text>
              <Text>🎂 Nascimento: {pet.dataNascimento}</Text>
            </View>
          ))}


        </ScrollView>
      )}
    </Formik>
  );
}


const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f6fa',
    flexGrow: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6c5ce7',
    textAlign: 'center',
    marginTop: 20,
  },
  subtitle: {
    textAlign: 'center',
    color: '#777',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    elevation: 3,
  },
  button: {
    marginTop: 15,
    backgroundColor: '#6c5ce7',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  listTitle: {
    marginTop: 25,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#444',
  },
  petCard: {
    marginTop: 10,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 15,
    elevation: 2,
  },
  petName: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
  },
});



