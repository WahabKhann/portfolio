import * as React from 'react';
import { ParallaxLayer } from '@react-spring/parallax';

import { socials } from '../MainInfo/index.constants';
import { Social } from '../MainInfo/index.styles';
import Form from '../Form';

import * as S from './index.styles';

import me from './assets/me.png';
import { useResponsive } from '../../Hooks/useResponsive';

function Contact() {
  const isResponsive = useResponsive();

  const handleFormSubmit = (info: any) => {
    console.log('Form submitted:', info);
    // Here, you can integrate an email-sending service like EmailJS or an API endpoint
  };

  return (
    <>
      <ParallaxLayer
        offset={isResponsive ? 10.05 : 10.3}
        speed={-3.5}
        style={{ pointerEvents: 'none' }}
      >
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
      </ParallaxLayer>
      <ParallaxLayer
        offset={isResponsive ? 10.05 : 10.3}
        speed={-3.5}
        style={{ pointerEvents: 'none' }}
      >
        <S.StyledMiniContainer left={false}>
          <S.ImageWrapper>
            <S.Image src={me} />
          </S.ImageWrapper>
        </S.StyledMiniContainer>
      </ParallaxLayer>
      <ParallaxLayer offset={10.2} speed={3.5} style={{ pointerEvents: 'auto' }}>
        <S.StyledBigContainer>
          <Form onSubmit={handleFormSubmit} />
        </S.StyledBigContainer>
      </ParallaxLayer>
    </>
  );
}

export default Contact;