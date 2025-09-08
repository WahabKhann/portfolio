import * as React from 'react';

import { socials } from '../MainInfo/index.constants';
import { Social } from '../MainInfo/index.styles';
import ContactForm from './ContactForm';

import * as S from './index.styles';

import me from './assets/me.png';

function WholeContactPage() {
  const handleFormSubmit = (formData: { [key: string]: string }) => {
    console.log('Form submitted:', formData);
    // Here, you can integrate an email-sending service like EmailJS or an API endpoint
  };

  return (
    <S.WholePageWrapper>
      <S.Breadcrumb>
        <S.BreadcrumbItem href="/">Home</S.BreadcrumbItem>
        <S.BreadcrumbItem>Contact</S.BreadcrumbItem>
      </S.Breadcrumb>
      <S.WholeContactWrapper>
        <S.StyledMiniContainer left={true}>
          <S.StyledText>Feel free to contact me</S.StyledText>
          <S.StyledLinks>
            {socials.map((social) => (
              <Social key={social.name} href={social.href} target="_blank">
                <social.icon />
              </Social>
            ))}
          </S.StyledLinks>
        </S.StyledMiniContainer>

        <S.StyledBigContainer>
          <ContactForm onSubmit={handleFormSubmit} />
        </S.StyledBigContainer>

        <S.StyledMiniContainer left={false}>
          <S.ImageWrapper>
            <S.Image src={me} />
          </S.ImageWrapper>
        </S.StyledMiniContainer>
      </S.WholeContactWrapper>
    </S.WholePageWrapper>
  );
}

export default WholeContactPage;